"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Bell,
  Check,
  CircleDot,
  Droplets,
  Gauge,
  Leaf,
  LoaderCircle,
  Orbit,
  Thermometer,
  Zap,
} from "lucide-react";
import { AlertPanel } from "@/components/AlertPanel";
import { MetricCard } from "@/components/MetricCard";
import { StatusBadge } from "@/components/StatusBadge";
import { CRICard } from "@/components/CRICard";
import { EnvironmentPanel } from "@/components/EnvironmentPanel";
import { ChartPanel } from "@/components/ChartPanel";
import { fetchAnalyticsHistory, fetchCurrentAnalytics } from "@/lib/api";
import {
  formatCompactNumber,
  formatMetricValue,
  formatTimestamp,
  getTrendDelta,
  getTrendDirection,
} from "@/lib/analytics";
import { useLiveSensorStream } from "@/hooks/useLiveSensorStream";
import { useAirQualityStore } from "@/store/airQualityStore";

function buildTrendLabel(label: string, current: number, baseline: number) {
  const direction = getTrendDirection(current, baseline);
  const delta = Math.abs(getTrendDelta(current, baseline));
  const prefix =
    direction === "up" ? "Above" : direction === "down" ? "Below" : "Aligned with";

  return `${prefix} ${label} by ${formatMetricValue(delta, 1)}`;
}

function getSystemSummary(level: "LOW" | "MODERATE" | "HIGH") {
  if (level === "HIGH") {
    return "Backend analytics indicate a high-severity air quality event. Review the space immediately.";
  }
  if (level === "MODERATE") {
    return "Backend analytics show elevated air quality conditions. Monitor the current trend closely.";
  }
  return "Backend analytics indicate a stable low-severity reading at the moment.";
}

export function Dashboard() {
  const [timestamp, setTimestamp] = useState<string>("");
  
  useLiveSensorStream();

  const {
    currentData,
    history,
    alerts,
    isConnected,
    connectionStatus,
    setCurrentData,
    setHistory,
    removeAlert,
  } = useAirQualityStore();

  useEffect(() => {
    // Set timestamp on client only to avoid hydration mismatch
    const timer = setTimeout(() => {
      setTimestamp(new Date().toLocaleString());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let mounted = true;

    async function loadInitialData() {
      const [current, historical] = await Promise.all([
        fetchCurrentAnalytics(),
        fetchAnalyticsHistory(),
      ]);

      if (!mounted) return;

      if (historical.length > 0) {
        setHistory(historical);
      }

      if (current) {
        const liveData = useAirQualityStore.getState().currentData;
        if (!liveData || current.timestamp > liveData.timestamp) {
          setCurrentData(current);
        }
      }
    }

    loadInitialData();

    return () => {
      mounted = false;
    };
  }, [setCurrentData, setHistory]);

  const data = currentData;
  const currentUAQS = data?.uaqs ?? 0;
  const oneHourBaseline = data?.average_1h_UAQS ?? 0;
  const threeHourBaseline = data?.average_3h_UAQS ?? 0;
  const hasSnapshot = Boolean(data);
  const liveStatusLabel =
    connectionStatus === "connected"
      ? "Live"
      : connectionStatus === "reconnecting"
        ? "Reconnecting"
        : connectionStatus === "connecting"
          ? "Connecting"
          : "Disconnected";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(52,211,153,0.12),_transparent_26%),radial-gradient(circle_at_right,_rgba(34,211,238,0.12),_transparent_24%),linear-gradient(180deg,_#06121b_0%,_#0b1f2b_42%,_#102a38_100%)]">
      <div className="absolute inset-x-0 top-0 h-72 bg-[linear-gradient(135deg,rgba(2,6,23,0.92),rgba(8,47,73,0.88),rgba(6,78,59,0.84))]" />
      <div className="absolute left-[-120px] top-24 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="absolute right-[-120px] top-16 h-96 w-96 rounded-full bg-cyan-400/14 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {!hasSnapshot ? (
          <section className="rounded-[32px] border border-white/10 bg-white/7 p-8 text-white shadow-[0_28px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl">
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <LoaderCircle className="h-10 w-10 animate-spin text-emerald-200" />
              <h2 className="mt-5 text-2xl font-semibold tracking-tight">
                Waiting for the latest processed reading
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/72">
                The dashboard is ready and waiting for backend analytics data. Cards,
                charts, and alerts will hydrate as soon as the latest reading arrives.
              </p>
            </div>
          </section>
        ) : null}

        <section className="space-y-8">
          {/* Premium Hero Section */}
          <div className="relative overflow-hidden rounded-[40px] border border-emerald-500/20 bg-gradient-to-br from-emerald-950/30 via-slate-900/40 to-cyan-950/30 p-12 text-white shadow-[0_40px_120px_rgba(16,185,129,0.15),inset_0_1px_0_rgba(16,185,129,0.1)] backdrop-blur-3xl lg:p-16">
            {/* Animated background elements */}
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl animate-float" style={{ animationDelay: '0s' }} />
            <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            
            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              {/* Left content */}
              <div className="flex-1 space-y-6 lg:max-w-2xl">
                <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/40 bg-emerald-950/40 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.3em] text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Analytics Engine
                </div>
                
                <div className="space-y-4">
                  <h1 className="text-5xl font-bold tracking-tighter leading-tight sm:text-6xl lg:text-7xl bg-gradient-to-r from-emerald-100 via-white to-cyan-100 bg-clip-text text-transparent">
                    Real-Time Air Quality Intelligence
                  </h1>
                  <p className="text-lg leading-8 text-white/80 sm:text-xl max-w-xl">
                    Advanced analytics engine processing backend data streams in real-time. Every metric, every reading, every insight powered by processed intelligence.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-950/30 px-4 py-2.5 text-sm font-semibold text-emerald-200">
                    <Check className="h-5 w-5" />
                    Backend Source of Truth
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-950/30 px-4 py-2.5 text-sm font-semibold text-cyan-200">
                    <Zap className="h-5 w-5" />
                    Real-Time Processing
                  </div>
                </div>
              </div>

              {/* Right side - Status card */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                      Stream Status
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                      <span className="text-2xl font-bold text-white">LIVE</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-white/10 pt-6 space-y-4">
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-[0.15em] mb-1">Latest Update</p>
                      <p className="text-sm font-semibold text-white/90">{timestamp || "Loading..."}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-[0.15em] mb-1">Data Source</p>
                      <p className="text-sm font-semibold text-emerald-200">Backend Analytics Payload</p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <div className="flex items-center justify-center h-12 rounded-lg border border-emerald-400/30 bg-emerald-950/30 text-emerald-200 font-semibold hover:bg-emerald-950/50 transition-all cursor-pointer">
                      View Raw Data
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Grid Section */}
          <div className="rounded-[32px] border border-white/10 bg-white/7 p-6 text-white shadow-[0_28px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl sm:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/7 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/72">
                    <Leaf className="h-4 w-4 text-emerald-300" />
                    Key Metrics
                  </div>
                  <div className="space-y-3">
                    <h2 className="max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">
                      Current Air Quality Status
                    </h2>
                    <p className="max-w-2xl text-sm leading-7 text-white/72 sm:text-base">
                      Live metrics from backend analytics processing.
                    </p>
                  </div>
                </div>

              <div className="rounded-[28px] border border-white/12 bg-slate-950/25 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                    Stream
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    {connectionStatus === "connected" ? (
                      <CircleDot className="h-4 w-4 text-emerald-300" />
                    ) : connectionStatus === "reconnecting" ||
                      connectionStatus === "connecting" ? (
                      <LoaderCircle className="h-4 w-4 animate-spin text-amber-200" />
                    ) : (
                      <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
                    )}
                    <span className="text-sm text-white/80">{liveStatusLabel}</span>
                    {isConnected ? (
                      <span className="rounded-full border border-emerald-300/35 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-100">
                        Live
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-xs text-white/55">
                    Latest update: {formatTimestamp(data?.timestamp)}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-[28px] border border-white/12 bg-white/6 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                    Alert Level
                  </p>
                  <div className="mt-3">
                    <StatusBadge level={data?.alertLevel ?? "LOW"} />
                  </div>
                </div>
                <div className="rounded-[28px] border border-white/12 bg-white/6 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                    System Summary
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/78">
                    {getSystemSummary(data?.alertLevel ?? "LOW")}
                  </p>
                </div>
                <div className="rounded-[28px] border border-white/12 bg-white/6 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                    Rolling Context
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/78">
                    Current UAQS is {formatMetricValue(currentUAQS, 1)} against 1-hour{" "}
                    {formatMetricValue(oneHourBaseline, 1)} and 3-hour{" "}
                    {formatMetricValue(threeHourBaseline, 1)} rolling averages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="UAQS"
            eyebrow="Primary"
            value={formatMetricValue(data?.uaqs, 1)}
            description="Unified air quality score from the backend analytics model."
            icon={Orbit}
            tone="emerald"
            trendLabel={buildTrendLabel("1h UAQS", currentUAQS, oneHourBaseline)}
          />
          <MetricCard
            title="Alert Level"
            eyebrow="Primary"
            value={data?.alertLevel ?? "LOW"}
            description="Backend severity level for the latest processed sample."
            icon={Bell}
            tone={
              data?.alertLevel === "HIGH"
                ? "rose"
                : data?.alertLevel === "MODERATE"
                  ? "amber"
                  : "emerald"
            }
          />
          <MetricCard
            title="CRI"
            eyebrow="Primary"
            value={formatMetricValue(data?.cri, 1)}
            description="Cognitive risk index supplied directly by the backend."
            icon={Activity}
            tone={data?.alertLevel === "HIGH" ? "rose" : "neutral"}
            trendLabel={buildTrendLabel("3h UAQS", currentUAQS, threeHourBaseline)}
          />
          <MetricCard
            title="AQI"
            eyebrow="Primary"
            value={formatMetricValue(data?.aqi, 1)}
            description="PM2.5-based AQI normalized by the backend to the 0-200 range."
            icon={Gauge}
            tone="neutral"
          />
        </section>

        {/* CRI Prominence Section */}
        <section className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
          <CRICard value={data?.cri ?? 0} />
          <EnvironmentPanel temperature={data?.temperature} humidity={data?.humidity} />
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="ACI"
            value={formatMetricValue(data?.aci, 1)}
            description="Air contamination index based on corrected PPM."
            icon={Gauge}
            tone="neutral"
          />
          <MetricCard
            title="Humidity"
            value={formatMetricValue(data?.humidity, 1)}
            unit="%"
            description="Relative humidity from the latest processed reading."
            icon={Droplets}
            tone="neutral"
          />
          <MetricCard
            title="Temperature"
            value={formatMetricValue(data?.temperature, 1)}
            unit="C"
            description="Canonical temperature field from the backend payload."
            icon={Thermometer}
            tone="neutral"
          />
          <MetricCard
            title="Exposure"
            value={formatCompactNumber(data?.exposure, 1)}
            description="Cumulative exposure value from backend analytics."
            icon={Leaf}
            tone="neutral"
          />
        </section>

        <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <ChartPanel
            title="UAQS and Rolling Averages"
            subtitle="Current unified air quality score compared with 1-hour and 3-hour rolling backend averages."
            data={history}
            metrics={[
              { key: "uaqs", label: "UAQS" },
              { key: "average_1h_UAQS", label: "1h avg UAQS" },
              { key: "average_3h_UAQS", label: "3h avg UAQS" },
            ]}
          />

          <div className="grid gap-4">
            <MetricCard
              title="1-Hour Rolling Average"
              eyebrow="Trend"
              value={formatMetricValue(data?.average_1h_UAQS, 1)}
              description="Short-window UAQS baseline from the backend."
              icon={Orbit}
              tone="neutral"
              trendLabel={buildTrendLabel("current UAQS", oneHourBaseline, currentUAQS)}
            />
            <MetricCard
              title="3-Hour Rolling Average"
              eyebrow="Trend"
              value={formatMetricValue(data?.average_3h_UAQS, 1)}
              description="Longer-window UAQS baseline from the backend."
              icon={Orbit}
              tone="neutral"
              trendLabel={buildTrendLabel("current UAQS", threeHourBaseline, currentUAQS)}
            />
            <div className="rounded-[32px] border border-white/10 bg-white/7 p-6 shadow-[0_20px_55px_rgba(2,6,23,0.24)] backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                Latest payload timestamp
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
                {formatTimestamp(data?.timestamp)}
              </p>
              <p className="mt-3 text-sm leading-7 text-white/70">
                This timestamp is shown directly from the latest backend reading.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <ChartPanel
            title="CRI and Exposure Trend"
            subtitle="Current risk and cumulative exposure over the stored history window."
            data={history}
            metrics={[
              { key: "cri", label: "CRI", color: "#ef4444" },
              { key: "exposure", label: "Exposure", color: "#f59e0b" },
            ]}
          />
          <ChartPanel
            title="Air Quality Components"
            subtitle="PM2.5, AQI, ACI, and corrected gas values for the current history window."
            data={history}
            metrics={[
              { key: "pm25", label: "PM2.5", color: "#38bdf8" },
              { key: "aqi", label: "AQI", color: "#10b981" },
              { key: "aci", label: "ACI", color: "#fb923c" },
              { key: "correctedPPM", label: "Corrected PPM", color: "#f472b6" },
            ]}
          />
        </section>

        <AlertPanel alerts={alerts} onRemoveAlert={removeAlert} />
      </div>
    </main>
  );
}
