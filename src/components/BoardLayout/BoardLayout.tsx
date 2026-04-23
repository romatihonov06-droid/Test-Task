import React from 'react';
import styled from 'styled-components';
import ColumnList from '@components/ColumnList/ColumnList';
import Sidebar from '@components/Sidebar/Sidebar';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.background};
`;

const Header = styled.header`
  padding: 16px 28px;
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 14px 16px;
  }
`;

const Logo = styled.h1`
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text.primary};
  letter-spacing: -0.3px;
`;

const Content = styled.main`
  display: flex;
  flex: 1;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    overflow-y: auto;
    overflow-x: hidden;
  }
`;

const BoardLayout: React.FC = () => (
  <Wrapper>
    <Header>
      <Logo>Kanban Dashboard</Logo>
    </Header>
    <Content>
      <ColumnList />
    </Content>
    <Sidebar />
  </Wrapper>
);

export default BoardLayout;
