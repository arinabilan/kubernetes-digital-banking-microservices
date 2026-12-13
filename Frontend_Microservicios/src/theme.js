import { createTheme } from '@mui/material/styles';

const navy = '#0F2942';
const navyLight = '#1E3A5F';
const cyan = '#0284C7';
const border = '#E2E8F0';
const slate = '#64748B';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: navy,
      light: navyLight,
      dark: '#0A1D30',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: cyan,
      light: '#38BDF8',
      dark: '#0369A1',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#16A34A',
      light: '#DCFCE7',
      dark: '#166534',
    },
    warning: {
      main: '#D97706',
      light: '#FEF3C7',
      dark: '#92400E',
    },
    error: {
      main: '#DC2626',
      light: '#FEE2E2',
      dark: '#991B1B',
    },
    info: {
      main: cyan,
      light: '#E0F2FE',
      dark: '#075985',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: slate,
    },
    divider: '#EDF2F7',
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: '"Inter", "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 800,
      fontSize: 'clamp(2.15rem, 5vw, 3.7rem)',
      lineHeight: 1.06,
      letterSpacing: '-0.04em',
      color: navy,
    },
    h2: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 800,
      fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
      lineHeight: 1.1,
      letterSpacing: '-0.035em',
      color: navy,
    },
    h3: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 800,
      fontSize: 'clamp(1.55rem, 3vw, 2.1rem)',
      lineHeight: 1.16,
      letterSpacing: '-0.03em',
      color: navy,
    },
    h4: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 800,
      fontSize: 'clamp(1.35rem, 2.6vw, 1.75rem)',
      lineHeight: 1.2,
      letterSpacing: '-0.025em',
      color: navy,
    },
    h5: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 700,
      color: navy,
    },
    h6: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      fontWeight: 700,
      color: navy,
    },
    button: {
      fontWeight: 700,
      letterSpacing: 0,
      textTransform: 'none',
    },
    body1: {
      color: '#334155',
    },
    body2: {
      color: slate,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
        },
        body: {
          backgroundColor: '#F8FAFC',
          color: '#0F172A',
          overflowX: 'hidden',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 44,
          paddingInline: 20,
          borderRadius: 10,
          fontSize: '0.92rem',
          fontWeight: 700,
          textTransform: 'none',
          transition: 'all 160ms ease',
        },
        containedPrimary: {
          background: `linear-gradient(180deg, #173A5E 0%, ${navy} 100%)`,
          boxShadow: '0 10px 22px -14px rgba(15, 41, 66, 0.75)',
          '&:hover': {
            background: `linear-gradient(180deg, ${navyLight} 0%, #0B2138 100%)`,
            boxShadow: '0 14px 28px -16px rgba(15, 41, 66, 0.85)',
          },
        },
        containedSecondary: {
          background: `linear-gradient(180deg, #0EA5E9 0%, ${cyan} 100%)`,
          boxShadow: '0 10px 22px -14px rgba(2, 132, 199, 0.8)',
          '&:hover': {
            background: 'linear-gradient(180deg, #0284C7 0%, #0369A1 100%)',
          },
        },
        outlined: {
          borderColor: '#CBD5E1',
          color: navy,
          backgroundColor: '#FFFFFF',
          '&:hover': {
            borderColor: '#94A3B8',
            backgroundColor: '#F8FAFC',
          },
        },
        text: {
          color: navy,
          minHeight: 44,
          '&:hover': {
            backgroundColor: 'rgba(15, 41, 66, 0.05)',
          },
        },
        sizeSmall: {
          minHeight: 44,
          paddingInline: 14,
          fontSize: '0.82rem',
          borderRadius: 8,
        },
        sizeLarge: {
          minHeight: 50,
          paddingInline: 26,
          fontSize: '1rem',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 10,
          '& fieldset': {
            borderColor: border,
          },
          '&:hover fieldset': {
            borderColor: '#94A3B8',
          },
          '&.Mui-focused fieldset': {
            borderColor: cyan,
            borderWidth: 2,
          },
        },
        input: {
          '&::placeholder': {
            color: '#94A3B8',
            opacity: 1,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: slate,
          '&.Mui-focused': {
            color: cyan,
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginLeft: 2,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          maxWidth: '100%',
          overflowX: 'auto',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid #EDF2F7',
          padding: '15px 18px',
          fontSize: '0.9rem',
          whiteSpace: 'nowrap',
        },
        head: {
          backgroundColor: '#F8FAFC',
          color: '#475569',
          fontWeight: 700,
          fontSize: '0.7rem',
          textTransform: 'uppercase',
          letterSpacing: '0.09em',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 150ms ease',
          '&:hover': {
            backgroundColor: '#F8FAFC',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          borderRadius: 999,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: navy,
          fontSize: '0.76rem',
          borderRadius: 8,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#94A3B8',
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          '& .MuiSwitch-switchBase.Mui-checked': {
            color: cyan,
          },
          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
            backgroundColor: cyan,
          },
        },
      },
    },
  },
});

export default theme;
