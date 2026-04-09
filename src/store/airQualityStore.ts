import { create } from "zustand";
import {
  AnalyticsHistoryPoint,
  AnalyticsPayload,
  LiveConnectionStatus,
  UiAlert,
} from "@/types";
import { createHistoryPoint, isMoreSevere, toUiAlert } from "@/lib/analytics";

interface AirQualityStore {
  currentData: AnalyticsPayload | null;
  history: AnalyticsHistoryPoint[];
  alerts: UiAlert[];
  isConnected: boolean;
  connectionStatus: LiveConnectionStatus;
  latestAlertLevel: AnalyticsPayload["alertLevel"] | null;
  setCurrentData: (data: AnalyticsPayload) => void;
  setHistory: (data: AnalyticsPayload[]) => void;
  addAlert: (alert: UiAlert) => void;
  removeAlert: (id: string) => void;
  clearAlerts: () => void;
  setIsConnected: (connected: boolean) => void;
  setConnectionStatus: (status: LiveConnectionStatus) => void;
}

const MAX_HISTORY_POINTS = 120;
const MAX_ALERTS = 20;

export const useAirQualityStore = create<AirQualityStore>((set) => ({
  currentData: null,
  history: [],
  alerts: [],
  isConnected: false,
  connectionStatus: "connecting",
  latestAlertLevel: null,
  setCurrentData: (data) => {
    set((state) => {
      const dedupedHistory = state.history.filter(
        (point) => point.timestamp !== data.timestamp
      );
      const historyPoint = createHistoryPoint(data, dedupedHistory.length);
      const history = [...dedupedHistory, historyPoint].slice(-MAX_HISTORY_POINTS);
      const shouldCreateDerivedAlert =
        data.alertLevel !== "LOW" &&
        isMoreSevere(data.alertLevel, state.latestAlertLevel);

      const alerts = shouldCreateDerivedAlert
        ? [toUiAlert(data), ...state.alerts].slice(0, MAX_ALERTS)
        : state.alerts;

      return {
        currentData: data,
        history,
        alerts,
        latestAlertLevel: data.alertLevel,
      };
    });
  },
  setHistory: (data) => {
    set((state) => {
      const normalized = Array.from(
        new Map(data.map((point) => [point.timestamp, point])).values()
      )
        .slice(-MAX_HISTORY_POINTS)
        .map((point, index) => createHistoryPoint(point, index));

      const latest = normalized[normalized.length - 1] ?? null;

      return {
        history: normalized,
        currentData: state.currentData ?? latest,
        latestAlertLevel: latest?.alertLevel ?? state.latestAlertLevel,
      };
    });
  },
  addAlert: (alert) => {
    set((state) => {
      const nextAlerts = [alert, ...state.alerts].reduce<UiAlert[]>(
        (acc, item) => {
          if (acc.some((existing) => existing.id === item.id)) {
            return acc;
          }
          acc.push(item);
          return acc;
        },
        []
      );

      return { alerts: nextAlerts.slice(0, MAX_ALERTS) };
    });
  },
  removeAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.filter((alert) => alert.id !== id),
    })),
  clearAlerts: () => set({ alerts: [] }),
  setIsConnected: (connected) => set({ isConnected: connected }),
  setConnectionStatus: (status) =>
    set({
      connectionStatus: status,
      isConnected: status === "connected",
    }),
}));
