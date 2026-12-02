import { createTheme } from "@mui/material/styles";

export const Theme = createTheme({
  // 1. Luxury Color Schemes (Champagne Gold, Obsidian & Warm Alabaster)
  colorSchemes: {
    light: {
      primary: {
        main: "#141414", // Deep Charcoal / Noir
        light: "#333333",
        dark: "#000000",
        contrastText: "#FAF8F5",
      },
      secondary: {
        main: "#A68A56", // Brushed Champagne Gold
        light: "#C5AD7E",
        dark: "#7E663A",
        contrastText: "#FFFFFF",
      },
      error: {
        main: "#9E2A2B", // Deep Burgundy
        light: "#C1494A",
        dark: "#751B1C",
      },
      warning: {
        main: "#B87D3B",
        light: "#D19A5C",
        dark: "#8C5B24",
      },
      info: {
        main: "#3D5A6C", // Slate Sapphire
        light: "#5E7E91",
        dark: "#263B48",
      },
      success: {
        main: "#2D5A4C", // Deep Emerald
        light: "#487B6B",
        dark: "#1B3B31",
      },
      text: {
        primary: "#141414",
        secondary: "#5C5852", // Warm Taupe
        disabled: "#9E9A93",
      },
      background: {
        default: "#FAF8F5", // Warm Alabaster / Silk
        paper: "#FFFFFF",
      },
      divider: "rgba(20, 20, 20, 0.10)",
    },

    dark: {
      primary: {
        main: "#D4AF37", // Metallic Gold
        light: "#E6C86E",
        dark: "#AA8922",
        contrastText: "#0C0C0E",
      },
      secondary: {
        main: "#E5DFD3", // Warm Ivory
        light: "#FFFFFF",
        dark: "#BDB5A6",
        contrastText: "#0C0C0E",
      },
      error: {
        main: "#CF6679",
        light: "#E28B9B",
        dark: "#A64456",
      },
      warning: {
        main: "#E0A96D",
        light: "#EBC091",
        dark: "#B58149",
      },
      info: {
        main: "#7FA1B5",
        light: "#9FBBD0",
        dark: "#5A7B8E",
      },
      success: {
        main: "#6B9E8A",
        light: "#8CB8A7",
        dark: "#4B7A67",
      },
      text: {
        primary: "#F5F2EB", // Soft Cream
        secondary: "#A6A095", // Muted Champagne Gray
        disabled: "#635F57",
      },
      background: {
        default: "#0B0B0D", // Matte Obsidian
        paper: "#141417", // Rich Onyx
      },
      divider: "rgba(212, 175, 55, 0.16)", // Subtle Gold Hairline
    },
  },

  // 2. Editorial Typography (Serif Headings + Clean Sans Body)
  // Tip: Import 'Playfair Display' & 'Plus Jakarta Sans' in your index.html / Google Fonts
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontSize: "3rem",
      fontWeight: 500,
      lineHeight: 1.15,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontSize: "2.25rem",
      fontWeight: 500,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontSize: "1.75rem",
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontSize: "1.5rem",
      fontWeight: 500,
      lineHeight: 1.35,
    },
    h5: {
      fontSize: "1.15rem",
      fontWeight: 500,
      letterSpacing: "0.02em",
    },
    h6: {
      fontSize: "1rem",
      fontWeight: 600,
      letterSpacing: "0.03em",
    },
    subtitle1: {
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.7,
      letterSpacing: "0.01em",
    },
    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: 500,
      letterSpacing: "0.02em",
    },
    body1: {
      fontSize: "0.95rem",
      fontWeight: 400,
      lineHeight: 1.65,
    },
    body2: {
      fontSize: "0.85rem",
      fontWeight: 400,
      lineHeight: 1.55,
    },
    button: {
      fontSize: "0.8rem",
      fontWeight: 600,
      letterSpacing: "0.12em", // Wide tracking for high-end feel
      textTransform: "uppercase",
    },
    overline: {
      fontSize: "0.7rem",
      fontWeight: 600,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
    },
  },

  // 3. Layout & Architectural Geometry
  spacing: 4,
  shape: {
    borderRadius: 2, // Crisp, tailored corners instead of bubbly curves
  },

  // 4. Component Overrides
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarWidth: "thin",
          "&::-webkit-scrollbar": { width: "6px", height: "6px" },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "var(--mui-palette-secondary-main)",
            borderRadius: "0px",
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, size: "large" },
      styleOverrides: {
        root: {
          borderRadius: 0, // Sharp couture edges
          padding: "12px 28px",
          transition: "all 0.3s ease",
        },
        outlined: {
          borderWidth: "1px",
          "&:hover": {
            borderWidth: "1px",
            backgroundColor: "var(--mui-palette-action-hover)",
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 }, // Flat surfaces with borders over heavy drop-shadows
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "1px solid var(--mui-palette-divider)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: "1px solid var(--mui-palette-divider)",
          transition: "border-color 0.3s ease, transform 0.3s ease",
          "&:hover": {
            borderColor: "var(--mui-palette-secondary-main)",
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "standard", fullWidth: true }, // Minimalist underline inputs
    },
    MuiChip: {
      defaultProps: { size: "small", variant: "outlined" },
      styleOverrides: {
        root: {
          borderRadius: 0,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontSize: "0.7rem",
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: "var(--mui-palette-background-default)",
          "& .MuiTableCell-head": {
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontSize: "0.75rem",
          },
        },
      },
    },
  },
});
