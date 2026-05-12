/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Geist",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Superfícies (Zinc) — extraído dos SVGs
        bg: {
          base: "#09090B",      // zinc-950 — fundo da página
          surface: "#18181B",   // zinc-900 — cards
          raised: "#27272A",    // zinc-800 — hover / elementos elevados
          muted: "#3F3F47",     // zinc-700 — bordas fortes
        },
        line: {
          DEFAULT: "#27272A",   // zinc-800 — borda padrão
          strong: "#3F3F47",    // zinc-700 — borda hover
        },
        ink: {
          DEFAULT: "#FAFAFA",   // texto primário
          muted: "#9F9FA9",     // zinc-400 — texto secundário
          dim: "#71717B",       // zinc-500 — texto terciário
          faint: "#52525C",     // zinc-600 — placeholder
        },
        // Ação primária (azul)
        brand: {
          DEFAULT: "#155DFC",   // botão primário
          hover: "#3B82F6",     // hover
          soft: "#51A2FF",      // links / acento suave
          bg: "rgba(21, 93, 252, 0.10)",  // bg de badge/seleção
          border: "rgba(21, 93, 252, 0.25)",
        },
        // CTA destaque (laranja institucional)
        accent: {
          DEFAULT: "#F54900",
          hover: "#E17100",
          soft: "#FFB900",
        },
        // Semânticos
        ok: {
          DEFAULT: "#00A63E",
          soft: "#00C950",
          bg: "rgba(0, 166, 62, 0.12)",
        },
        warn: {
          DEFAULT: "#F0B100",
          soft: "#FDC700",
          bg: "rgba(240, 177, 0, 0.12)",
        },
        bad: {
          DEFAULT: "#FB2C36",
          soft: "#FF6467",
          bg: "rgba(251, 44, 54, 0.12)",
        },
        // Cores categóricas (dashboards / gráficos)
        cat: {
          blue: "#3B82F6",
          orange: "#F59E0B",
          green: "#10B981",
          purple: "#8B5CF6",
          pink: "#D4537E",
          cyan: "#06B6D4",
        },
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        DEFAULT: "8px",
        md: "10px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(0 0 0 / 0.4)",
        focus: "0 0 0 3px rgba(21, 93, 252, 0.25)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "shimmer": "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};
