import { io, Socket } from "socket.io-client";
import { normalizeSensorReading } from "@/lib/analytics";
import { AnalyticsPayload, LiveConnectionStatus, UiAlert } from "@/types";

let socket: Socket | null = null;
let activeSubscriptions = 0;
let lastReportedError = "";
let lastReportedAt = 0;

function getSocketUrl() {
  return process.env.NEXT_PUBLIC_SOCKET_IO_URL || "http://localhost:3000";
}

function ensureSocket() {
  if (!socket) {
    socket = io(getSocketUrl(), {
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: Infinity,
      transports: ["polling", "websocket"],
      tryAllTransports: true,
      withCredentials: true,
    });
  }

  return socket;
}

export function ensureSocketConnection() {
  const client = ensureSocket();

  if (!client.connected) {
    client.connect();
  }

  return client;
}

export function subscribeToSensorUpdates(handlers: {
  onReading: (reading: AnalyticsPayload) => void;
  onConnectionChange?: (status: LiveConnectionStatus) => void;
  onAlert?: (alert: UiAlert) => void;
  onError?: (message: string) => void;
}) {
  const client = ensureSocketConnection();
  activeSubscriptions += 1;

  const handleConnecting = () => {
    handlers.onConnectionChange?.("connecting");
  };

  const handleConnect = () => {
    handlers.onConnectionChange?.("connected");
    lastReportedError = "";
    lastReportedAt = 0;
    client.emit("subscribe-sensor-updates");
  };

  const handleDisconnect = () => {
    handlers.onConnectionChange?.("disconnected");
  };

  const handleReconnectAttempt = () => {
    handlers.onConnectionChange?.("reconnecting");
  };

  const handleSensorUpdate = (payload: unknown) => {
    const reading = normalizeSensorReading(payload);
    if (reading) {
      handlers.onReading(reading);
    }
  };

  const handleAlert = (payload: unknown) => {
    const alert = mapIncomingAlert(payload);
    if (alert) {
      handlers.onAlert?.(alert);
    }
  };

  const handleConnectError = (error: Error) => {
    handlers.onConnectionChange?.("reconnecting");
    if (shouldReportSocketError(error.message)) {
      handlers.onError?.(error.message);
    }
  };

  handleConnecting();
  client.on("connect", handleConnect);
  client.on("disconnect", handleDisconnect);
  client.io.on("reconnect_attempt", handleReconnectAttempt);
  client.on("sensor-update", handleSensorUpdate);
  client.on("alert", handleAlert);
  client.on("connect_error", handleConnectError);

  if (client.connected) {
    handleConnect();
  }

  return () => {
    activeSubscriptions = Math.max(0, activeSubscriptions - 1);
    client.off("connect", handleConnect);
    client.off("disconnect", handleDisconnect);
    client.io.off("reconnect_attempt", handleReconnectAttempt);
    client.off("sensor-update", handleSensorUpdate);
    client.off("alert", handleAlert);
    client.off("connect_error", handleConnectError);

    if (activeSubscriptions === 0) {
      disconnectSocket();
    }
  };
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
  activeSubscriptions = 0;
}

function mapIncomingAlert(raw: unknown): UiAlert | null {
  if (!raw || typeof raw !== "object") return null;

  const candidate = raw as Partial<UiAlert> & {
    severity?: string;
    alertLevel?: string;
  };

  const level =
    candidate.level ??
    (candidate.alertLevel === "HIGH" || candidate.severity === "danger"
      ? "HIGH"
      : candidate.alertLevel === "MODERATE" || candidate.severity === "warning"
        ? "MODERATE"
        : "LOW");

  if (typeof candidate.message !== "string") {
    return null;
  }

  return {
    id:
      typeof candidate.id === "string"
        ? candidate.id
        : `backend-${Date.now()}-${candidate.message.slice(0, 16)}`,
    message: candidate.message,
    level,
    timestamp:
      typeof candidate.timestamp === "number" ? candidate.timestamp : Date.now(),
    source: "backend",
  };
}

function shouldReportSocketError(message: string) {
  if (!message || typeof message !== "string") return false;

  const normalized = message.toLowerCase().trim();
  
  // Filter out common transient socket.io errors that don't need reporting
  const silencedPatterns = [
    "websocket error",
    "xhr poll error",
    "xhr poll",
    "transport error",
    "econnrefused",
    "enotfound",
    "enetunreach",
    "etimedout",
  ];
  
  if (silencedPatterns.some(pattern => normalized.includes(pattern))) {
    return false;
  }

  // Prevent spam: only report same error once per 15 seconds
  const now = Date.now();
  if (lastReportedError === normalized && now - lastReportedAt < 15000) {
    return false;
  }

  lastReportedError = normalized;
  lastReportedAt = now;
  return true;
}
