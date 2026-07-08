import { createTheme } from '@mui/material/styles';

// src/index.css의 CSS 변수(컬러 팔레트 디자인 시스템.md 기준) 값을
// MUI 팔레트에 그대로 반영합니다. (라이트 모드 기준 값)
const colors = {
  primary: '#131921',
  primaryLight: '#232F3E',
  primaryDark: '#0F1111',

  secondary: '#7B2CBF',
  accent: '#FF9900',

  bgPrimary: '#FFFFFF',
  bgSecondary: '#EAEDED',

  textPrimary: '#0F1111',
  textSecondary: '#565959',
  textMuted: '#94A3B8',

  buttonPrimary: '#FEBD69',
  buttonHover: '#F3A847',
  link: '#007185',
  linkHover: '#C7511F',
};

const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary,
      light: colors.primaryLight,
      dark: colors.primaryDark,
      contrastText: colors.bgPrimary,
    },
    secondary: {
      main: colors.secondary,
      contrastText: '#FFFFFF',
    },
    warning: {
      // 포인트(accent) 컬러 - CTA, 강조 배지 등에 사용
      main: colors.accent,
      contrastText: colors.textPrimary,
    },
    background: {
      default: colors.bgPrimary,
      paper: colors.bgSecondary,
    },
    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
      disabled: colors.textMuted,
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily:
      '"Noto Sans KR", "Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h2: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    overline: { fontWeight: 700, letterSpacing: '2px' },
  },
  components: {
    MuiLink: {
      styleOverrides: {
        root: {
          color: colors.link,
          '&:hover': {
            color: colors.linkHover,
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
  },
});

export default theme;
export { colors };
