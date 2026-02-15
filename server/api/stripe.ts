/**
 * Stripe Integration API
 * Handles subscription checkout, webhooks, and subscription management
 */

import { Router, Request, Response } from "express";
import Stripe from "stripe";
import { db } from "../db";
import { users, subscriptions } from "@shared/schema";
import { eq } from "drizzle-orm";
import { authMiddleware } from "./auth";
import 'dotenv/config';

const router = Router();

// Initialize Stripe (use test key if not configured)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2026-01-28.clover",
});

// Pricing plans configuration
const PLANS = {
  free: {
    name: "Free",
    priceId: null,
    price: 0,
    features: [
      "Access to ELI5 explanations",
      "Basic learning paths",
      "Community forums",
      "Limited AI assistant queries",
    ],
  },
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRICE_ID_PRO || "price_pro_monthly",
    price: 29,
    features: [
      "All Free features",
      "Full curriculum access",
      "Unlimited AI assistant",
      "Code playgrounds",
      "Progress tracking",
      "Certificates",
    ],
  },
  team: {
    name: "Team",
    priceId: process.env.STRIPE_PRICE_ID_TEAM || "price_team_monthly",
    price: 99,
    features: [
      "All Pro features",
      "Team management dashboard",
      "Analytics & reporting",
      "Priority support",
      "Custom learning paths",
      "SSO integration",
    ],
  },
};

/**
 * GET /api/stripe/plans
 * Get available subscription plans
 */
router.get("/plans", (_req: Request, res: Response) => {
  res.json({
    plans: Object.entries(PLANS).map(([key, plan]) => ({
      id: key,
      ...plan,
    })),
  });
});

/**
 * POST /api/stripe/create-checkout-session
 * Create a Stripe Checkout session for subscription
 */
router.post("/create-checkout-session", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { planId } = req.body;
    const userId = req.user!.id;

    if (!planId || planId === "free") {
      return res.status(400).json({ error: "Cannot checkout for free plan" });
    }

    const plan = PLANS[planId as keyof typeof PLANS];
    if (!plan || !plan.priceId) {
      return res.status(400).json({ error: "Invalid plan" });
    }

    // Get or create Stripe customer
    let stripeCustomerId = req.user!.stripeCustomerId;

    if (!stripeCustomerId) {
      const customer = await stripe.customers.create({
        email: req.user!.email,
        name: req.user!.name || req.user!.username || undefined,
        metadata: {
          userId: userId,
        },
      });
      stripeCustomerId = customer.id;

      // Save Stripe customer ID to user
      await db
        .update(users)
        .set({ stripeCustomerId, updatedAt: new Date() })
        .where(eq(users.id, userId));
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price: plan.priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.APP_URL || "http://localhost:5000"}/settings?subscription=success`,
      cancel_url: `${process.env.APP_URL || "http://localhost:5000"}/pricing?subscription=canceled`,
      metadata: {
        userId: userId,
        planId: planId,
      },
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error: any) {
    console.error("Checkout session error:", error);
    res.status(500).json({ error: error.message || "Failed to create checkout session" });
  }
});

/**
 * POST /api/stripe/create-portal-session
 * Create a Stripe Customer Portal session for subscription management
 */
router.post("/create-portal-session", authMiddleware, async (req: Request, res: Response) => {
  try {
    const stripeCustomerId = req.user!.stripeCustomerId;

    if (!stripeCustomerId) {
      return res.status(400).json({ error: "No subscription found" });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: stripeCustomerId,
      return_url: `${process.env.APP_URL || "http://localhost:5000"}/settings`,
    });

    res.json({ url: session.url });
  } catch (error: any) {
    console.error("Portal session error:", error);
    res.status(500).json({ error: error.message || "Failed to create portal session" });
  }
});

/**
 * GET /api/stripe/subscription
 * Get current user's subscription status
 */
router.get("/subscription", authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;

    // Get subscription from database
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .orderBy(subscriptions.createdAt)
      .limit(1);

    if (!subscription) {
      return res.json({
        plan: "free",
        status: "free",
        features: PLANS.free.features,
      });
    }

    // Determine plan based on price ID
    let planName = "pro";
    if (subscription.stripePriceId === PLANS.team.priceId) {
      planName = "team";
    }

    res.json({
      plan: planName,
      status: subscription.status,
      currentPeriodEnd: subscription.currentPeriodEnd,
      cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
      features: PLANS[planName as keyof typeof PLANS].features,
    });
  } catch (error: any) {
    console.error("Get subscription error:", error);
    res.status(500).json({ error: error.message || "Failed to get subscription" });
  }
});

/**
 * POST /api/stripe/cancel
 * Cancel subscription at period end
 */
router.post("/cancel", authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;

    // Get subscription
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .limit(1);

    if (!subscription || !subscription.stripeSubscriptionId) {
      return res.status(400).json({ error: "No active subscription found" });
    }

    // Cancel at period end in Stripe
    await stripe.subscriptions.update(subscription.stripeSubscriptionId, {
      cancel_at_period_end: true,
    });

    // Update local database
    await db
      .update(subscriptions)
      .set({ cancelAtPeriodEnd: true, updatedAt: new Date() })
      .where(eq(subscriptions.id, subscription.id));

    res.json({ message: "Subscription will be canceled at period end" });
  } catch (error: any) {
    console.error("Cancel subscription error:", error);
    res.status(500).json({ error: error.message || "Failed to cancel subscription" });
  }
});

/**
 * POST /api/stripe/reactivate
 * Reactivate a canceled subscription
 */
router.post("/reactivate", authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;

    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .limit(1);

    if (!subscription || !subscription.stripeSubscriptionId) {
      return res.status(400).json({ error: "No subscription found" });
    }

    // Reactivate in Stripe
    await stripe.subscriptions.update(subscription.stripeSubscriptionId, {
      cancel_at_period_end: false,
    });

    // Update local database
    await db
      .update(subscriptions)
      .set({ cancelAtPeriodEnd: false, updatedAt: new Date() })
      .where(eq(subscriptions.id, subscription.id));

    res.json({ message: "Subscription reactivated" });
  } catch (error: any) {
    console.error("Reactivate subscription error:", error);
    res.status(500).json({ error: error.message || "Failed to reactivate subscription" });
  }
});

/**
 * POST /api/stripe/webhook
 * Handle Stripe webhook events
 * Note: This endpoint should NOT use authMiddleware
 */
router.post("/webhook", async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: Stripe.Event;

  try {
    if (webhookSecret) {
      // Verify webhook signature in production
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } else {
      // In development without webhook secret, parse directly
      event = req.body as Stripe.Event;
    }
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutComplete(session);
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdate(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionDeleted(subscription);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        await handlePaymentFailed(invoice);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error("Webhook handler error:", error);
    res.status(500).json({ error: "Webhook handler failed" });
  }
});

// Webhook handlers
async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.userId;
  if (!userId) return;

  const subscriptionId = session.subscription as string;
  const customerId = session.customer as string;

  // Get subscription details from Stripe
  const stripeSubscription = await stripe.subscriptions.retrieve(subscriptionId) as Stripe.Subscription;

  // Update user's subscription status
  const periodEnd = (stripeSubscription as any).current_period_end;
  const periodStart = (stripeSubscription as any).current_period_start;
  
  await db
    .update(users)
    .set({
      subscriptionStatus: "active",
      stripeCustomerId: customerId,
      subscriptionEndDate: periodEnd ? new Date(periodEnd * 1000) : new Date(),
      updatedAt: new Date(),
    })
    .where(eq(users.id, userId));

  // Create subscription record
  await db.insert(subscriptions).values({
    userId: userId,
    stripeSubscriptionId: subscriptionId,
    stripePriceId: stripeSubscription.items.data[0]?.price.id,
    status: stripeSubscription.status,
    currentPeriodStart: periodStart ? new Date(periodStart * 1000) : new Date(),
    currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : new Date(),
    cancelAtPeriodEnd: stripeSubscription.cancel_at_period_end,
  });

  console.log(`Subscription created for user ${userId}`);
}

async function handleSubscriptionUpdate(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;

  // Find user by Stripe customer ID
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.stripeCustomerId, customerId))
    .limit(1);

  if (!user) return;

  // Extract period dates with type safety
  const periodStart = (subscription as any).current_period_start;
  const periodEnd = (subscription as any).current_period_end;

  // Update subscription record
  const existingSub = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.stripeSubscriptionId, subscription.id))
    .limit(1);

  if (existingSub.length > 0) {
    await db
      .update(subscriptions)
      .set({
        status: subscription.status,
        currentPeriodStart: periodStart ? new Date(periodStart * 1000) : new Date(),
        currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : new Date(),
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        updatedAt: new Date(),
      })
      .where(eq(subscriptions.stripeSubscriptionId, subscription.id));
  }

  // Update user subscription status
  const newStatus = subscription.status === "active" ? "active" : 
                   subscription.status === "past_due" ? "past_due" : "canceled";
  
  await db
    .update(users)
    .set({
      subscriptionStatus: newStatus,
      subscriptionEndDate: periodEnd ? new Date(periodEnd * 1000) : new Date(),
      updatedAt: new Date(),
    })
    .where(eq(users.id, user.id));

  console.log(`Subscription updated for user ${user.id}: ${subscription.status}`);
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;

  // Find user by Stripe customer ID
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.stripeCustomerId, customerId))
    .limit(1);

  if (!user) return;

  // Update user to free status
  await db
    .update(users)
    .set({
      subscriptionStatus: "free",
      subscriptionEndDate: null,
      updatedAt: new Date(),
    })
    .where(eq(users.id, user.id));

  // Update subscription record
  await db
    .update(subscriptions)
    .set({
      status: "canceled",
      updatedAt: new Date(),
    })
    .where(eq(subscriptions.stripeSubscriptionId, subscription.id));

  console.log(`Subscription canceled for user ${user.id}`);
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  const customerId = invoice.customer as string;

  // Find user by Stripe customer ID
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.stripeCustomerId, customerId))
    .limit(1);

  if (!user) return;

  // Update user to past_due status
  await db
    .update(users)
    .set({
      subscriptionStatus: "past_due",
      updatedAt: new Date(),
    })
    .where(eq(users.id, user.id));

  console.log(`Payment failed for user ${user.id}`);
}

export default router;
