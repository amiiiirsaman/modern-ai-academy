/**
 * Admin notifications by email (Amazon SES v2).
 * ADMIN_ALERT_EMAIL: recipient (and default sender). ALERT_FROM_EMAIL: optional verified sender.
 * SES sandbox: both addresses must be verified identities in the SES region.
 * Failures are logged and never thrown: a notification must not block the user's action.
 */
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { fromHttp } from "@aws-sdk/credential-provider-http";

let client: SESv2Client | null = null;

export async function notifyAdmin(subject: string, body: string): Promise<boolean> {
  const to = process.env.ADMIN_ALERT_EMAIL;
  if (!to) {
    console.warn("[notify] ADMIN_ALERT_EMAIL not set; skipping email:", subject);
    return false;
  }
  const from = process.env.ALERT_FROM_EMAIL || to;
  try {
    // On ECS, send with the task role (granted ses:SendEmail) rather than any static keys in the environment.
    const onEcs = !!process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI;
    client ??= new SESv2Client({
      region: process.env.SES_REGION || process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || "us-west-2",
      ...(onEcs ? { credentials: fromHttp({}) } : {}),
    });
    await client.send(
      new SendEmailCommand({
        FromEmailAddress: from,
        Destination: { ToAddresses: [to] },
        Content: { Simple: { Subject: { Data: subject }, Body: { Text: { Data: body } } } },
      }),
    );
    console.log("[notify] email sent:", subject);
    return true;
  } catch (err: any) {
    console.error("[notify] email failed:", err?.name || err, err?.message || "");
    return false;
  }
}
