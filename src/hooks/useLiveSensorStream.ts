"use client";

import { useEffect } from "react";
import { subscribeToSensorUpdates } from "@/lib/socket";
import { useAirQualityStore } from "@/store/airQualityStore";

export function useLiveSensorStream() {
  const setCurrentData = useAirQualityStore((state) => state.setCurrentData);
  const setConnectionStatus = useAirQualityStore(
    (state) => state.setConnectionStatus
  );
  const addAlert = useAirQualityStore((state) => state.addAlert);

  useEffect(() => {
    return subscribeToSensorUpdates({
      onReading: setCurrentData,
      onConnectionChange: setConnectionStatus,
      onAlert: addAlert,
      onError: (message) => {
        // Only log unexpected errors (transient socket errors are already filtered)
        if (message && !message.toLowerCase().includes("socket")) {
          console.warn("Socket connection warning:", message);
        }
      },
    });
  }, [addAlert, setConnectionStatus, setCurrentData]);
}
