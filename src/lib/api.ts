import { AnalyticsPayload } from "@/types";
import {
  parseAnalyticsPayload,
  parseHistoryPayload,
  parseRangePayload,
  parseStatisticsPayload,
  unwrapPayload,
} from "@/lib/analytics";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function getApiCandidates(path: string) {
  const candidates = new Set<string>();

  if (API_URL) {
    candidates.add(`${API_URL}${path}`);
  }

  if (typeof window !== "undefined") {
    candidates.add(`${window.location.origin}/api${path}`);
  }

  candidates.add(`/api${path}`);

  return Array.from(candidates);
}

async function fetchJson(path: string) {
  const candidates = getApiCandidates(path);
  let lastError: unknown = null;

  for (const url of candidates) {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Failed to fetch");
}

function isNotFoundError(error: unknown) {
  return error instanceof Error && error.message.includes("status: 404");
}

export async function fetchCurrentAnalytics(): Promise<AnalyticsPayload | null> {
  try {
    const raw = await fetchJson("/data");
    return parseAnalyticsPayload(unwrapPayload(raw));
  } catch (error) {
    if (!isNotFoundError(error)) {
      console.warn(
        "Current analytics bootstrap unavailable; waiting for live updates.",
        error
      );
    }
    return null;
  }
}

export async function fetchAnalyticsHistory(limit = 120): Promise<AnalyticsPayload[]> {
  try {
    const raw = await fetchJson(`/history?limit=${limit}`);
    return parseHistoryPayload(raw);
  } catch (error) {
    if (!isNotFoundError(error)) {
      console.warn(
        "Analytics history bootstrap unavailable; charts will populate from live updates.",
        error
      );
    }
    return [];
  }
}

export async function fetchAnalyticsStatistics(hours = 24) {
  try {
    const raw = await fetchJson(`/statistics?hours=${hours}`);
    return parseStatisticsPayload(raw);
  } catch (error) {
    if (!isNotFoundError(error)) {
      console.warn("Analytics statistics request failed.", error);
    }
    return null;
  }
}

export async function fetchAnalyticsRange(startDate: string, endDate: string) {
  try {
    const raw = await fetchJson(
      `/data/range?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`
    );
    return parseRangePayload(raw);
  } catch (error) {
    if (!isNotFoundError(error)) {
      console.warn("Analytics range request failed.", error);
    }
    return [];
  }
}
