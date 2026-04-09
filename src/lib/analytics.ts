import {
  AlertLevel,
  AnalyticsHistoryPoint,
  AnalyticsPayload,
  BackendReadingInput,
  SensorUpdateEnvelope,
  UiAlert,
} from "@/types";

const levelOrder: Record<AlertLevel, number> = {
  LOW: 0,
  MODERATE: 1,
  HIGH: 2,
};

export function getAlertTone(level: AlertLevel) {
  const tones = {
    LOW: {
      badge:
        "border-emerald-400/60 bg-emerald-500/15 text-emerald-50 shadow-[0_0_0_1px_rgba(52,211,153,0.22)]",
      text: "text-emerald-100",
      accent: "from-emerald-300 via-teal-300 to-cyan-300",
      surface: "border-emerald-400/20 bg-emerald-500/10",
      ring: "shadow-[0_0_0_1px_rgba(52,211,153,0.18)]",
      label: "Stable processed reading",
    },
    MODERATE: {
      badge:
        "border-amber-300/70 bg-amber-400/15 text-amber-50 shadow-[0_0_0_1px_rgba(251,191,36,0.24)]",
      text: "text-amber-100",
      accent: "from-amber-200 via-orange-300 to-rose-300",
      surface: "border-amber-300/25 bg-amber-400/10",
      ring: "shadow-[0_0_0_1px_rgba(251,191,36,0.2)]",
      label: "Elevated air quality signal",
    },
    HIGH: {
      badge:
        "border-rose-300/70 bg-rose-500/15 text-rose-50 shadow-[0_0_0_1px_rgba(251,113,133,0.26)]",
      text: "text-rose-100",
      accent: "from-rose-200 via-red-300 to-orange-300",
      surface: "border-rose-300/20 bg-rose-500/10",
      ring: "shadow-[0_0_0_1px_rgba(251,113,133,0.2)]",
      label: "High severity event",
    },
  } as const;

  return tones[level];
}

export function formatMetricValue(value: number | null | undefined, digits = 1) {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatCompactNumber(value: number | null | undefined, digits = 1) {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatTimestamp(timestamp: number | null | undefined) {
  if (!timestamp) return "Waiting for backend data";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(timestamp));
}

export function formatChartTime(timestamp: number) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

export function createHistoryPoint(
  payload: AnalyticsPayload,
  index = 0
): AnalyticsHistoryPoint {
  return {
    ...payload,
    id: `${payload.timestamp}-${index}`,
  };
}

export function toUiAlert(payload: AnalyticsPayload): UiAlert {
  return {
    id: `derived-${payload.timestamp}-${payload.alertLevel}`,
    level: payload.alertLevel,
    timestamp: payload.timestamp,
    source: "derived",
    message:
      payload.alertLevel === "HIGH"
        ? "Backend severity is HIGH. Review indoor air conditions immediately."
        : payload.alertLevel === "MODERATE"
          ? "Backend severity is MODERATE. Air quality metrics are elevated."
          : "Latest processed reading remains in the LOW severity band.",
  };
}

export function parseAnalyticsPayload(input: unknown): AnalyticsPayload | null {
  if (!input || typeof input !== "object") return null;

  const raw = extractReadingCandidate(input as BackendReadingInput | SensorUpdateEnvelope);
  if (!raw) return null;

  const normalized: AnalyticsPayload = {
    pm25: toNumber(raw.pm25),
    aqi: toNumber(raw.aqi),
    mq135_ppm: toNumber(raw.mq135_ppm),
    correctedPPM: toNumber(raw.correctedPPM),
    aci: toNumber(raw.aci),
    uaqs: toNumber(raw.uaqs),
    exposure: toNumber(raw.exposure),
    average_1h_UAQS: toNumber(raw.average_1h_UAQS),
    average_3h_UAQS: toNumber(raw.average_3h_UAQS),
    cri: toNumber(raw.cri),
    humidity: toNumber(raw.humidity),
    temperature: toNumber(raw.temperature ?? raw.temp),
    alertLevel: raw.alertLevel ?? "LOW",
    timestamp: normalizeTimestamp(raw.timestamp),
  };

  if (
    Object.values({
      pm25: normalized.pm25,
      aqi: normalized.aqi,
      mq135_ppm: normalized.mq135_ppm,
      correctedPPM: normalized.correctedPPM,
      aci: normalized.aci,
      uaqs: normalized.uaqs,
      exposure: normalized.exposure,
      average_1h_UAQS: normalized.average_1h_UAQS,
      average_3h_UAQS: normalized.average_3h_UAQS,
      cri: normalized.cri,
      humidity: normalized.humidity,
      temperature: normalized.temperature,
      timestamp: normalized.timestamp,
    }).some((value) => Number.isNaN(value)) ||
    !isAlertLevel(normalized.alertLevel)
  ) {
    return null;
  }

  return normalized;
}

export function normalizeSensorReading(input: unknown) {
  return parseAnalyticsPayload(input);
}

export function unwrapPayload<T>(input: unknown): T | null {
  if (input && typeof input === "object" && "data" in input) {
    return (input as { data?: T }).data ?? null;
  }

  return (input as T) ?? null;
}

export function parseHistoryPayload(input: unknown): AnalyticsPayload[] {
  const unwrapped = unwrapPayload<unknown>(input);
  const list = Array.isArray(unwrapped)
    ? unwrapped
    : unwrapped && typeof unwrapped === "object" && "items" in (unwrapped as object)
      ? ((unwrapped as { items?: unknown[] }).items ?? [])
      : [];

  return list
    .map((item) => parseAnalyticsPayload(item))
    .filter((item): item is AnalyticsPayload => item !== null);
}

export function parseStatisticsPayload(input: unknown) {
  const unwrapped = unwrapPayload<unknown>(input);
  return unwrapped && typeof unwrapped === "object" ? unwrapped : null;
}

export function parseRangePayload(input: unknown): AnalyticsPayload[] {
  return parseHistoryPayload(input);
}

export function getTrendDirection(current: number, baseline: number) {
  if (current > baseline + 0.5) return "up" as const;
  if (current < baseline - 0.5) return "down" as const;
  return "stable" as const;
}

export function getTrendDelta(current: number, baseline: number) {
  return current - baseline;
}

export function isMoreSevere(next: AlertLevel, previous: AlertLevel | null) {
  if (!previous) return true;
  return levelOrder[next] > levelOrder[previous];
}

function isAlertLevel(value: unknown): value is AlertLevel {
  return value === "LOW" || value === "MODERATE" || value === "HIGH";
}

function extractReadingCandidate(
  input: BackendReadingInput | SensorUpdateEnvelope
): BackendReadingInput | null {
  const envelopeData =
    "data" in input && input.data && typeof input.data === "object" ? input.data : null;

  if (!envelopeData && !("pm25" in input || "temperature" in input || "temp" in input)) {
    return null;
  }

  return {
    ...(input as BackendReadingInput),
    ...(envelopeData ?? {}),
    timestamp:
      envelopeData?.timestamp ??
      ("timestamp" in input ? input.timestamp : undefined) ??
      Date.now(),
  };
}

function normalizeTimestamp(value: number | string | Date | undefined) {
  if (typeof value === "number") return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? Number.NaN : parsed;
  }
  return Date.now();
}

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? Number.NaN : parsed;
  }
  return Number.NaN;
}
