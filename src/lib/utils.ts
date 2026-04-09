import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { COLORS, CRI_THRESHOLDS, PM25_THRESHOLDS, UAQS_THRESHOLDS, AQI_THRESHOLDS } from "./theme"

/**
 * Merge Tailwind classes with proper override support
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format numbers with proper decimal places and locale support
 */
export function formatNumber(value: number, decimals: number = 1): string {
  if (!Number.isFinite(value)) return "—"
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/**
 * Format large numbers in compact form (e.g., 1.2K, 3.5M)
 */
export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) return "—"
  
  const absValue = Math.abs(value)
  if (absValue >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (absValue >= 1_000) return `${(value / 1_000).toFixed(1)}K`
  return formatNumber(value, 1)
}

/**
 * Get color tone based on threshold boundaries
 */
export function getValueTone(
  value: number,
  thresholds: Record<string, { max: number; tone: string }>
): "emerald" | "amber" | "rose" | "neutral" {
  const sorted = Object.entries(thresholds).sort((a, b) => a[1].max - b[1].max)
  
  for (const [, threshold] of sorted) {
    if (value <= threshold.max) {
      return threshold.tone as "emerald" | "amber" | "rose" | "neutral"
    }
  }
  
  return "neutral"
}

/**
 * Get color tone for AQI values
 */
export function getAqiTone(value: number): "emerald" | "amber" | "rose" | "neutral" {
  return getValueTone(value, AQI_THRESHOLDS)
}

/**
 * Get color tone for PM2.5 values
 */
export function getPm25Tone(value: number): "emerald" | "amber" | "rose" | "neutral" {
  return getValueTone(value, PM25_THRESHOLDS)
}

/**
 * Get color tone for CRI values
 */
export function getCriTone(value: number): "emerald" | "amber" | "rose" | "neutral" {
  return getValueTone(value, CRI_THRESHOLDS)
}

/**
 * Get color tone for UAQS values
 */
export function getUaqsTone(value: number): "emerald" | "amber" | "rose" | "neutral" {
  return getValueTone(value, UAQS_THRESHOLDS)
}

/**
 * Get Tailwind color class for a tone
 */
export function getToneColor(tone: "emerald" | "amber" | "rose" | "neutral"): string {
  const colorMap = {
    emerald: "text-emerald-400",
    amber: "text-amber-400",
    rose: "text-rose-400",
    neutral: "text-slate-300",
  }
  return colorMap[tone]
}

/**
 * Get Tailwind background class for a tone
 */
export function getToneBg(tone: "emerald" | "amber" | "rose" | "neutral"): string {
  const bgMap = {
    emerald: "bg-emerald-500/10 border-emerald-400/30",
    amber: "bg-amber-500/10 border-amber-400/30",
    rose: "bg-rose-500/10 border-rose-400/30",
    neutral: "bg-white/5 border-white/10",
  }
  return bgMap[tone]
}

/**
 * Get hex color value for a tone
 */
export function getToneHexColor(tone: "emerald" | "amber" | "rose" | "neutral"): string {
  return COLORS.tones[tone].main
}

/**
 * Animate a number from current to target value
 */
export function animateNumber(
  from: number,
  to: number,
  duration: number = 500,
  onUpdate: (value: number) => void
): void {
  const startTime = Date.now()
  const diff = to - from
  
  const animate = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    // Easing function: ease-out-quad
    const easeProgress = 1 - Math.pow(1 - progress, 2)
    const current = from + diff * easeProgress
    
    onUpdate(current)
    
    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }
  
  animate()
}

/**
 * Get status label from alert level
 */
export function getStatusLabel(level: "LOW" | "MODERATE" | "HIGH"): string {
  const labels = {
    LOW: "STABLE",
    MODERATE: "ELEVATED",
    HIGH: "CRITICAL",
  }
  return labels[level]
}

/**
 * Get CSS custom properties for a tone
 */
export function getToneCssVar(tone: "emerald" | "amber" | "rose" | "neutral"): Record<string, string> {
  const toneConfig = COLORS.tones[tone]
  return {
    "--color": toneConfig.main,
    "--glow": toneConfig.glow,
    "--bg": toneConfig.light,
  }
}
