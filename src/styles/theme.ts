export const theme = {
  colors: {
    background: '#f0f2f5',
    surface: '#ffffff',
    surfaceHover: '#f8f9fb',
    border: '#e8eaed',
    text: {
      primary: '#1a1a2e',
      secondary: '#6b7280',
      muted: '#9ca3af',
    },
    accent: '#6366f1',
    accentHover: '#5253cc',
    priority: {
      low: '#10b981',
      medium: '#f59e0b',
      high: '#ef4444',
    },
    column: {
      todo: '#6366f1',
      inProgress: '#f59e0b',
      done: '#10b981',
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    pill: '999px',
  },
  breakpoints: {
    mobile: '390px',
    tablet: '768px',
  },
  shadows: {
    card: '0 2px 8px rgba(0,0,0,0.08)',
    cardHover: '0 4px 16px rgba(0,0,0,0.12)',
    sidebar: '-4px 0 24px rgba(0,0,0,0.12)',
    column: '0 2px 12px rgba(0,0,0,0.06)',
  },
} as const;

export type AppTheme = typeof theme;
