import React from 'react';
import styled from 'styled-components';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 16px;
  color: #cdd6f4;
  background: #11111b;
  padding: 24px;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 20px;
  color: #ef4444;
`;

const Message = styled.pre`
  font-size: 13px;
  color: #6c7086;
  max-width: 500px;
  white-space: pre-wrap;
  word-break: break-word;
`;

const Btn = styled.button`
  padding: 10px 24px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: #6366f1;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  &:hover { background: #5253cc; }
`;

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary]', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <Wrapper>
          <Title>Что-то пошло не так</Title>
          <Message>{this.state.error?.message}</Message>
          <Btn onClick={this.handleReset}>Попробовать снова</Btn>
        </Wrapper>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
