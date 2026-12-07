import { createTheme } from "@mui/material/styles";

export const AdminTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-mui-color-scheme",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#13382E", // Deep Heritage Emerald
          light: "#27594B",
          dark: "#0A211B",
          contrastText: "#F8F7F2",
        },
        secondary: {
          main: "#9C6B43", // Brushed Bronze / Cognac
          light: "#BA8B63",
          dark: "#734C2C",
          contrastText: "#FFFFFF",
        },
        error: {
          main: "#A12B2B",
          light: "#C44D4D",
          dark: "#751A1A",
        },
        warning: {
          main: "#C27D2C",
          light: "#DB9A4E",
          dark: "#8F5919",
        },
        info: {
          main: "#2E5B75",
          light: "#4E7D99",
          dark: "#1C3B4D",
        },
        success: {
          main: "#256D52",
          light: "#438F73",
          dark: "#164735",
        },
        text: {
          primary: "#121C19",
          secondary: "#4F5C57",
          disabled: "#919C97",
        },
        background: {
          default: "#F6F5F0", // Soft Limestone
          paper: "#FFFFFF",
        },
        divider: "rgba(18, 28, 25, 0.10)",
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#4FB28E", // Luminous Jade
          light: "#7AC9AC",
          dark: "#338567",
          contrastText: "#091411",
        },
        secondary: {
          main: "#D9A073", // Warm Copper
          light: "#E6BA96",
          dark: "#AB764C",
          contrastText: "#091411",
        },
        error: {
          main: "#E06C75",
          light: "#EB9198",
          dark: "#B34B53",
        },
        warning: {
          main: "#E5A95C",
          light: "#EFC083",
          dark: "#B88039",
        },
        info: {
          main: "#64A3C7",
          light: "#8BBCD9",
          dark: "#427A99",
        },
        success: {
          main: "#52B788",
          light: "#7CCBA6",
          dark: "#358A63",
        },
        text: {
          primary: "#EDF2EF",
          secondary: "#A3B2AC",
          disabled: "#5E6E68",
        },
        background: {
          default: "#091210", // Deep Forest Night
          paper: "#111F1B",
        },
        divider: "rgba(237, 242, 239, 0.12)",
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
