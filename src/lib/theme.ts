/**
 * Centralized Design System & Theme Configuration
 * Provides design tokens, color palettes, animations, and thresholds
 * for consistent styling across all components
 */

// Color Palette - Dark Theme
export const COLORS = {
  // Background
  bg: {
    dark: "#0f172a", // Deep slate for main background
    surface: "#1e293b", // Slate for cards and surfaces
    elevated: "#334155", // Lighter for elevated elements
  },
  // Text
  text: {
    primary: "#f1f5f9", // Slate-50
    secondary: "#cbd5e1", // Slate-300
    tertiary: "#94a3b8", // Slate-400
    inverse: "#0f172a", // Dark text on light backgrounds
  },
  // Status Colors
  status: {
    emerald: "#10b981", // Safe/Good
    amber: "#f59e0b", // Warning/Moderate
    rose: "#ef4444", // Critical/High
    blue: "#3b82f6", // Info/Neutral
  },
  // Tones for metrics
  tones: {
    emerald: {
      light: "#d1fae5",
      main: "#10b981",
      dark: "#047857",
      glow: "rgba(16, 185, 129, 0.3)",
    },
    amber: {
      light: "#fef3c7",
      main: "#f59e0b",
      dark: "#d97706",
      glow: "rgba(245, 158, 11, 0.3)",
    },
    rose: {
      light: "#ffe4e6",
      main: "#ef4444",
      dark: "#dc2626",
      glow: "rgba(239, 68, 68, 0.3)",
    },
    neutral: {
      light: "#f1f5f9",
      main: "#64748b",
      dark: "#334155",
      glow: "rgba(100, 116, 139, 0.2)",
    },
  },
  // Semantic
  semantic: {
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
  },
  // Transparency borders
  border: "rgba(255, 255, 255, 0.1)",
  borderLight: "rgba(255, 255, 255, 0.2)",
};

// Spacing System (4px base grid)
export const SPACING = {
  xs: "0.125rem", // 2px
  sm: "0.25rem", // 4px
  md: "0.5rem", // 8px
  lg: "0.75rem", // 12px
  xl: "1rem", // 16px
  "2xl": "1.5rem", // 24px
  "3xl": "2rem", // 32px
  "4xl": "2.5rem", // 40px
};

// Typography System
export const TYPOGRAPHY = {
  // Font families
  family: {
    sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    mono: "'Fira Code', 'Monaco', monospace",
  },
  // Font sizes
  size: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
    "5xl": "3rem", // 48px
  },
  // Font weights
  weight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Transitions & Animations
export const TRANSITIONS = {
  fast: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
  base: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
  slow: "all 500ms cubic-bezier(0.4, 0, 0.2, 1)",
};

// Shadows & Elevation
export const SHADOWS = {
  none: "none",
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
};

// Glow Effects (shadow-based)
export const GLOWS = {
  emerald: "0 0 20px rgba(16, 185, 129, 0.3)",
  amber: "0 0 20px rgba(245, 158, 11, 0.3)",
  rose: "0 0 20px rgba(239, 68, 68, 0.3)",
  blue: "0 0 20px rgba(59, 130, 246, 0.3)",
  neutral: "0 0 15px rgba(100, 116, 139, 0.2)",
};

// Glassmorphism Effect
export const GLASS = {
  card: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(12px)",
    borderRadius: "1.5rem",
  },
  interactive: {
    background: "rgba(255, 255, 255, 0.08)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(12px)",
  },
};

// Responsive Breakpoints
export const BREAKPOINTS = {
  mobile: "320px",
  tablet: "640px",
  desktop: "1024px",
  large: "1280px",
};

// Animation Keyframes
export const KEYFRAMES = {
  float: `
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
  `,
  glow: `
    @keyframes glow {
      0%, 100% { box-shadow: 0 0 20px currentColor; }
      50% { box-shadow: 0 0 40px currentColor; }
    }
  `,
  slideUp: `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  shimmer: `
    @keyframes shimmer {
      0% { background-position: -1000px 0; }
      100% { background-position: 1000px 0; }
    }
  `,
  pulse: `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `,
};

// Air Quality Thresholds
export const AQI_THRESHOLDS = {
  good: { max: 50, tone: "emerald" as const },
  moderate: { max: 100, tone: "amber" as const },
  unhealthy_sensitive: { max: 150, tone: "amber" as const },
  unhealthy: { max: 200, tone: "rose" as const },
  very_unhealthy: { max: 300, tone: "rose" as const },
  hazardous: { max: Infinity, tone: "rose" as const },
};

// PM2.5 Thresholds (µg/m³)
export const PM25_THRESHOLDS = {
  good: { max: 12, tone: "emerald" as const },
  moderate: { max: 35.5, tone: "amber" as const },
  unhealthy_sensitive: { max: 55.5, tone: "amber" as const },
  unhealthy: { max: 150.5, tone: "rose" as const },
  very_unhealthy: { max: 250.5, tone: "rose" as const },
  hazardous: { max: Infinity, tone: "rose" as const },
};

// CRI (Cognitive Risk Index) Thresholds
export const CRI_THRESHOLDS = {
  safe: { max: 30, tone: "emerald" as const, label: "SAFE" },
  moderate: { max: 60, tone: "amber" as const, label: "MODERATE" },
  high: { max: 80, tone: "rose" as const, label: "HIGH RISK" },
  critical: { max: 100, tone: "rose" as const, label: "CRITICAL RISK" },
};

// UAQS Thresholds (Unified Air Quality Score)
export const UAQS_THRESHOLDS = {
  good: { max: 25, tone: "emerald" as const },
  moderate: { max: 50, tone: "amber" as const },
  poor: { max: 75, tone: "rose" as const },
  very_poor: { max: 100, tone: "rose" as const },
};

// Design System Export
export const DESIGN_TOKENS = {
  colors: COLORS,
  spacing: SPACING,
  typography: TYPOGRAPHY,
  transitions: TRANSITIONS,
  shadows: SHADOWS,
  glows: GLOWS,
  glass: GLASS,
  breakpoints: BREAKPOINTS,
  thresholds: {
    aqi: AQI_THRESHOLDS,
    pm25: PM25_THRESHOLDS,
    cri: CRI_THRESHOLDS,
    uaqs: UAQS_THRESHOLDS,
  },
};
