import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from '@styles/theme';
import { GlobalStyle } from '@styles/globalStyles';
import BoardPage from '@pages/BoardPage';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';

import { AppTheme } from '@styles/theme';

const App: React.FC = () => (
  <ThemeProvider theme={theme as AppTheme}>
    <GlobalStyle />
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/board" element={<BoardPage />} />
          <Route path="*" element={<Navigate to="/board" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  </ThemeProvider>
);

export default App;
