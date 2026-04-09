export type AlertLevel = "LOW" | "MODERATE" | "HIGH";
export type LiveConnectionStatus =
  | "connecting"
  | "connected"
  | "reconnecting"
  | "disconnected";

export interface AnalyticsPayload {
  pm25: number;
  aqi: number;
  mq135_ppm: number;
  correctedPPM: number;
  aci: number;
  uaqs: number;
  exposure: number;
  average_1h_UAQS: number;
  average_3h_UAQS: number;
  cri: number;
  humidity: number;
  temperature: number;
  alertLevel: AlertLevel;
  timestamp: number;
}

export interface BackendReadingInput {
  pm25?: number;
  aqi?: number;
  mq135_ppm?: number;
  correctedPPM?: number;
  aci?: number;
  uaqs?: number;
  exposure?: number;
  average_1h_UAQS?: number;
  average_3h_UAQS?: number;
  cri?: number;
  humidity?: number;
  temperature?: number;
  temp?: number;
  alertLevel?: AlertLevel;
  timestamp?: number | string | Date;
}

export interface SensorUpdateEnvelope {
  timestamp?: number | string | Date;
  data?: BackendReadingInput;
}

export interface AnalyticsHistoryPoint extends AnalyticsPayload {
  id: string;
}

export interface UiAlert {
  id: string;
  message: string;
  level: AlertLevel;
  timestamp: number;
  source?: "backend" | "derived";
}
