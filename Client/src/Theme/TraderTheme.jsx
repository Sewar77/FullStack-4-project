import { createTheme } from "@mui/material/styles";

export const TraderTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-mui-color-scheme",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#163A5F", // Deep Maritime Navy
          light: "#2B5B8C",
          dark: "#0C233B",
          contrastText: "#FFFFFF",
        },
        secondary: {
          main: "#C87D20", // Burnished Amber / Commerce Gold
          light: "#E09B43",
          dark: "#965A10",
          contrastText: "#FFFFFF",
        },
        error: {
          main: "#B82828",
          light: "#D94C4C",
          dark: "#851616",
        },
        warning: {
          main: "#D47A1E",
          light: "#EB9742",
          dark: "#9C540B",
        },
        info: {
          main: "#1E6B8C",
          light: "#3E8EB0",
          dark: "#114861",
        },
        success: {
          main: "#1B7A56", // Crisp Profit / Fulfilled Green
          light: "#369C75",
          dark: "#0E5238",
        },
        text: {
          primary: "#0F172A", // Deep Slate Ink
          secondary: "#475569",
          disabled: "#94A3B8",
        },
        background: {
          default: "#F4F6F9", // Cool Alabaster / Mist
          paper: "#FFFFFF",
        },
        divider: "rgba(15, 23, 42, 0.09)",
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#4C9AFF", // Electric Sapphire
          light: "#7AB5FF",
          dark: "#2673D9",
          contrastText: "#08121E",
        },
        secondary: {
          main: "#F0A848", // Luminous Amber
          light: "#F5BE73",
          dark: "#C48127",
          contrastText: "#140E05",
        },
        error: {
          main: "#F06A6A",
          light: "#F59393",
          dark: "#C24444",
        },
        warning: {
          main: "#F2A34B",
          light: "#F7BC79",
          dark: "#C27A2B",
        },
        info: {
          main: "#56B4D9",
          light: "#80C9E6",
          dark: "#3389AB",
        },
        success: {
          main: "#3ECF8E", // Bright Mint / Growth Green
          light: "#6EE0AD",
          dark: "#24A36A",
        },
        text: {
          primary: "#F1F5F9",
          secondary: "#94A3B8",
          disabled: "#475569",
        },
        background: {
          default: "#0B111A", // Midnight Slate
          paper: "#131C2B", // Elevated Navy Card
        },
        divider: "rgba(241, 245, 249, 0.11)",
      },
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, sans-serif`,
    h4: {
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    h6: {
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    subtitle2: {
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      fontSize: "0.72rem",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarGutter: "stable",
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRight: `1px solid ${theme.vars.palette.divider}`,
        }),
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        outlined: ({ theme }) => ({
          borderColor: theme.vars.palette.divider,
        }),
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: ({ theme }) => ({
          fontWeight: 600,
          fontSize: "0.75rem",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          color: theme.vars.palette.text.secondary,
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
        }),
        body: ({ theme }) => ({
          fontSize: "0.875rem",
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
          fontVariantNumeric: "tabular-nums", // Aligns prices, quantities, and SKUs cleanly
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 6,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});
