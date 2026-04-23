import React from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import BoardLayout from '@components/BoardLayout/BoardLayout';

const BoardPage: React.FC = () => (
  <ErrorBoundary>
    <BoardLayout />
  </ErrorBoundary>
);

export default BoardPage;
