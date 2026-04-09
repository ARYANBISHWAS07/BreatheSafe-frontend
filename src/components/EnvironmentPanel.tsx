"use client";

import { useMemo } from "react";
import { Thermometer, Droplets } from "lucide-react";
import { formatNumber, cn } from "@/lib/utils";

interface EnvironmentPanelProps {
  temperature?: number;
  humidity?: number;
}

export function EnvironmentPanel({
  temperature = 20,
  humidity = 50,
}: EnvironmentPanelProps) {
  // Temperature state: cold, cool, moderate, warm, hot
  const temperatureState = useMemo(() => {
    if (temperature < 5) return { label: "COLD", color: "#3b82f6", range: "< 5°C" };
    if (temperature < 15)
      return { label: "COOL", color: "#06b6d4", range: "5–15°C" };
    if (temperature < 25)
      return { label: "MODERATE", color: "#10b981", range: "15–25°C" };
    if (temperature < 30)
      return { label: "WARM", color: "#f59e0b", range: "25–30°C" };
    return { label: "HOT", color: "#ef4444", range: "> 30°C" };
  }, [temperature]);

  // Humidity state: dry, optimal, humid, very_humid
  const humidityState = useMemo(() => {
    if (humidity < 30) return { label: "DRY", color: "#f59e0b", range: "< 30%" };
    if (humidity < 40)
      return { label: "LOW", color: "#f59e0b", range: "30–40%" };
    if (humidity < 60)
      return { label: "OPTIMAL", color: "#10b981", range: "40–60%" };
    if (humidity < 70)
      return { label: "HIGH", color: "#f59e0b", range: "60–70%" };
    return { label: "VERY HIGH", color: "#ef4444", range: "> 70%" };
  }, [humidity]);

  const temperaturePercent = Math.min(
    100,
    Math.max(0, ((temperature + 10) / 50) * 100)
  );
  const humidityPercent = Math.min(100, Math.max(0, humidity));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {/* Temperature Card */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl p-6",
          "border backdrop-blur-md transition-all duration-300",
          "border-blue-400/30 bg-blue-500/10",
          "hover:border-blue-400/50 hover:bg-blue-500/15"
        )}
      >
        <div className="relative z-10 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2.5 rounded-lg bg-blue-500/20 border border-blue-400/30">
                <Thermometer className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Temperature</h3>
                <p className="text-xs text-white/60">{temperatureState.range}</p>
              </div>
            </div>
          </div>

          {/* Large Value */}
          <div className="space-y-3">
            <div>
              <div
                className="text-4xl font-bold tracking-tight"
                style={{ color: temperatureState.color }}
              >
                {formatNumber(temperature, 1)}°C
              </div>
            </div>

            {/* Gauge Background */}
            <div className="space-y-2">
              {/* Gradient Gauge */}
              <div
                className="h-3 rounded-full overflow-hidden"
                style={{
                  background: `linear-gradient(90deg, 
                    #3b82f6 0%,
                    #06b6d4 25%,
                    #10b981 50%,
                    #f59e0b 75%,
                    #ef4444 100%)`,
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500 opacity-0"
                  style={{
                    width: `${temperaturePercent}%`,
                    backgroundColor: temperatureState.color,
                    boxShadow: `0 0 10px ${temperatureState.color}40`,
                  }}
                />
              </div>

              {/* Scale Labels */}
              <div className="flex justify-between text-xs text-white/50 px-1">
                <span>-10°C</span>
                <span>40°C</span>
              </div>
            </div>

            {/* Status Badge */}
            <div
              className={cn(
                "inline-block px-3 py-1 rounded-lg text-sm font-semibold uppercase tracking-wide",
                "border transition-all duration-300"
              )}
              style={{
                backgroundColor: `${temperatureState.color}20`,
                borderColor: `${temperatureState.color}60`,
                color: temperatureState.color,
              }}
            >
              {temperatureState.label}
            </div>
          </div>

          {/* Context Alert */}
          {(temperature < 5 || temperature > 30) && (
            <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
              <p className="text-xs text-white/70">
                {temperature < 5
                  ? "⚠️ Temperature is below optimal range"
                  : "⚠️ Temperature is above optimal range"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Humidity Card */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl p-6",
          "border backdrop-blur-md transition-all duration-300",
          "border-cyan-400/30 bg-cyan-500/10",
          "hover:border-cyan-400/50 hover:bg-cyan-500/15"
        )}
      >
        <div className="relative z-10 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2.5 rounded-lg bg-cyan-500/20 border border-cyan-400/30">
                <Droplets className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Humidity</h3>
                <p className="text-xs text-white/60">{humidityState.range}</p>
              </div>
            </div>
          </div>

          {/* Large Value */}
          <div className="space-y-3">
            <div>
              <div
                className="text-4xl font-bold tracking-tight"
                style={{ color: humidityState.color }}
              >
                {formatNumber(humidity, 0)}%
              </div>
            </div>

            {/* Gauge Background */}
            <div className="space-y-2">
              {/* Gradient Gauge */}
              <div
                className="h-3 rounded-full overflow-hidden"
                style={{
                  background: `linear-gradient(90deg, 
                    #f59e0b 0%,
                    #f59e0b 40%,
                    #10b981 60%,
                    #ef4444 100%)`,
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500 opacity-0"
                  style={{
                    width: `${humidityPercent}%`,
                    backgroundColor: humidityState.color,
                    boxShadow: `0 0 10px ${humidityState.color}40`,
                  }}
                />
              </div>

              {/* Scale Labels */}
              <div className="flex justify-between text-xs text-white/50 px-1">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Status Badge */}
            <div
              className={cn(
                "inline-block px-3 py-1 rounded-lg text-sm font-semibold uppercase tracking-wide",
                "border transition-all duration-300"
              )}
              style={{
                backgroundColor: `${humidityState.color}20`,
                borderColor: `${humidityState.color}60`,
                color: humidityState.color,
              }}
            >
              {humidityState.label}
            </div>
          </div>

          {/* Context Alert */}
          {(humidity < 30 || humidity > 70) && (
            <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
              <p className="text-xs text-white/70">
                {humidity < 30
                  ? "⚠️ Air is too dry – consider humidification"
                  : "⚠️ Humidity is high – ensure adequate ventilation"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
