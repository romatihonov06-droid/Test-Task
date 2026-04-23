import React from 'react';
import styled, { css, keyframes } from 'styled-components';
import { useAppDispatch, useAppSelector } from '@hooks/useAppDispatch';
import { closeSidebar } from '@store/uiSlice';
import { selectSidebarOpen, selectSidebarMode } from '@store/selectors';
import CardForm from './CardForm';
import ColumnForm from './ColumnForm';

const slideIn = keyframes`
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.2);
  z-index: 50;
`;

const Panel = styled.aside`
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: 360px;
  max-width: 100vw;
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.sidebar};
  z-index: 51;
  display: flex;
  flex-direction: column;
  padding: ${({ theme }) => theme.spacing.lg};
  gap: ${({ theme }) => theme.spacing.md};
  overflow-y: auto;
  animation: ${css`${slideIn}`} 0.22s ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100vw;
  }
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const PanelTitle = styled.h2`
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
`;

const CloseBtn = styled.button`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: 14px;
  width: 30px;
  height: 30px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s;

  &:hover { color: ${({ theme }) => theme.colors.text.primary}; }
`;

const TITLES: Record<string, string> = {
  'create-card': 'Task description',
  'edit-card': 'Edit Task',
  'create-column': 'Column Description',
  'edit-column': 'Edit Column',
};

const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const open = useAppSelector(selectSidebarOpen);
  const mode = useAppSelector(selectSidebarMode);

  if (!open || !mode) return null;

  const isCardMode = mode === 'create-card' || mode === 'edit-card';

  return (
    <>
      <Overlay onClick={() => dispatch(closeSidebar())} />
      <Panel role="dialog" aria-modal="true" aria-label={TITLES[mode]}>
        <PanelHeader>
          <PanelTitle>{TITLES[mode] ?? ''}</PanelTitle>
          <CloseBtn aria-label="Закрыть" onClick={() => dispatch(closeSidebar())}>✕</CloseBtn>
        </PanelHeader>
        {isCardMode ? <CardForm /> : <ColumnForm />}
      </Panel>
    </>
  );
};

export default Sidebar;
