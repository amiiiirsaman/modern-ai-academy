import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, TrendingUp, Calendar, Layers, BarChart3, Settings, Target, RefreshCw } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLTimeSeries() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 26: Time Series Forecasting"
        subtitle="Model future values using past observations, capturing trend, seasonality, cycles, and noise."
        badge="Specialized Topics"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "Time Series", href: "/ml/time-series" },
        ]}
      >
        <TLDRBox points={[
          "Components: trend (long-term), seasonality (calendar), cycles, noise",
          "Classical: naive baselines, exponential smoothing, ARIMA/SARIMA",
          "ML/DL: lag features + tree models, RNNs/LSTMs, Transformers",
          "Evaluation: MAE/RMSE/MAPE, rolling/expanding window backtesting"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">26.1 Time Series Basics</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Core Characteristics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                A time series is a sequence of observations indexed in time order, usually collected at <span className="font-medium text-foreground">regular intervals</span> (hourly, daily, monthly).
              </p>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Trend:</span>
                  <span className="text-muted-foreground"> long-term increase/decrease</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Seasonality:</span>
                  <span className="text-muted-foreground"> calendar-driven patterns</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Cyclicity:</span>
                  <span className="text-muted-foreground"> longer, irregular cycles</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Noise:</span>
                  <span className="text-muted-foreground"> residual random variation</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                Visualization and Diagnostics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Line plots</span>, decomposition (trend/seasonal/residual), and <span className="font-medium text-foreground">autocorrelation (ACF/PACF)</span> help identify structure and guide model choice.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">26.2 Classical Forecasting Methods</h2>
          
          <div className="space-y-4">
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Naive and Baseline Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Naive (random walk):</span> forecast equals the last observed value</li>
                  <li><span className="font-medium text-foreground">Seasonal naive:</span> uses last value from same season (e.g., same day last week)</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  These baselines provide simple benchmarks for more complex models.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-blue-400" />
                  Exponential Smoothing Family
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">SES (Simple Exponential Smoothing):</span> weighted average with exponentially decaying weights; good when no clear trend/seasonality</li>
                  <li><span className="font-medium text-foreground">Holt/Holt-Winters:</span> adds components for trend and seasonality (additive or multiplicative)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">AR, MA, and ARIMA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 md:grid-cols-3 text-sm mb-2">
                  <div className="p-2 rounded bg-background/50">
                    <span className="font-medium text-foreground">AR:</span>
                    <span className="text-muted-foreground"> linear function of past values</span>
                  </div>
                  <div className="p-2 rounded bg-background/50">
                    <span className="font-medium text-foreground">MA:</span>
                    <span className="text-muted-foreground"> depends on past error terms</span>
                  </div>
                  <div className="p-2 rounded bg-background/50">
                    <span className="font-medium text-foreground">I (Integrated):</span>
                    <span className="text-muted-foreground"> differencing for stationarity</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">ARIMA</span> combines AR + I + MA; <span className="font-medium text-foreground">SARIMA</span> adds seasonal terms for recurring patterns.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">26.3 Machine Learning and Deep Learning Forecasting</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  Feature-based ML
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Linear regression, random forests, gradient boosting using <span className="font-medium text-foreground">lag features</span> (y_t-1, y_t-2, ...) and calendar/exogenous variables.
                </p>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p><span className="text-purple-400">Recursive:</span> predict one step, feed back for multi-step</p>
                  <p><span className="text-blue-400">Direct:</span> separate models for each horizon</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                  Deep Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">RNNs, LSTMs:</span> learn complex temporal dependencies from raw sequences</li>
                  <li><span className="font-medium text-foreground">CNNs, Transformers:</span> long-range patterns, often outperform classic methods on large datasets</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">26.4 Seasonality, Multiple Series, and Hierarchies</h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  Multiple Seasonalities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Many series exhibit <span className="font-medium text-foreground">multiple seasonal patterns</span> (daily + weekly + yearly), requiring models that represent several periodicities.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Exogenous Inputs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Including <span className="font-medium text-foreground">external variables</span> (weather, prices, promotions, events) can significantly improve forecasts.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Hierarchical Forecasting</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Forecasts should be <span className="font-medium text-foreground">coherent across levels</span> (national → regional → store). Reconcile or allocate using historical proportions.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">26.5 Evaluation, Backtesting, and Workflow</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Error Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 text-sm mb-2">
                  <span className="px-2 py-1 rounded bg-background/50 text-foreground">MAE</span>
                  <span className="px-2 py-1 rounded bg-background/50 text-foreground">RMSE</span>
                  <span className="px-2 py-1 rounded bg-background/50 text-foreground">MAPE</span>
                  <span className="px-2 py-1 rounded bg-background/50 text-foreground">Scaled errors</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Choice depends on scale, presence of zeros, and business interpretability.
                </p>
              </CardContent>
            </Card>

            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Backtesting</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Time-series cross-validation uses <span className="font-medium text-foreground">rolling or expanding windows</span> rather than random splits to mimic real-world forecasting (train on past, test on future).
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                Practical Workflow
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Data cleaning, missing values, outliers</li>
                <li>Exploratory analysis and decomposition</li>
                <li>Baseline classical models (naive, exponential smoothing, ARIMA)</li>
                <li>ML/deep learning if complexity and data volume justify it</li>
                <li>Rigorous backtesting and metric comparison before deployment</li>
              </ol>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "Time series components: trend, seasonality, cycles, noise",
              "Baselines: naive (last value), seasonal naive (same season last period)",
              "Exponential smoothing: SES for simple, Holt-Winters for trend + seasonality",
              "ARIMA: AR + differencing + MA for non-stationary series; SARIMA adds seasonality",
              "ML: lag features + tree models; strategies: recursive vs direct multi-step",
              "Deep learning: RNNs/LSTMs for sequences, Transformers for long-range patterns",
              "Backtesting: rolling/expanding windows, not random splits"
            ].map((takeaway, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-md bg-emerald-500/5 border border-emerald-500/20">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{takeaway}</p>
              </div>
            ))}
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
