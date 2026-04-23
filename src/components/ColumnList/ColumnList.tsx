import React, { memo } from 'react';
import styled from 'styled-components';
import { useAppSelector, useAppDispatch } from '@hooks/useAppDispatch';
import { selectColumnOrder } from '@store/selectors';
import { openSidebar } from '@store/uiSlice';
import Column from '@components/Column/Column';

const Wrapper = styled.div`
  display: flex;
  gap: 16px;
  padding: 24px 28px;
  overflow-x: auto;
  flex: 1;
  align-items: flex-start;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    overflow-x: unset;
    overflow-y: auto;
    padding: 16px;
    gap: 16px;
  }
`;

const AddColumnBtn = styled.button`
  min-width: 44px;
  width: 44px;
  height: 44px;
  background: ${({ theme }) => theme.colors.surface};
  border: 2px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
  transition: border-color 0.15s, color 0.15s, background 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
    background: #f0f0ff;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
    min-width: unset;
    height: 44px;
  }
`;

const ColumnList: React.FC = memo(() => {
  const dispatch = useAppDispatch();
  const columnOrder = useAppSelector(selectColumnOrder);

  return (
    <Wrapper>
      {columnOrder.map(id => (
        <Column key={id} columnId={id} />
      ))}
      <AddColumnBtn
        aria-label="Добавить колонку"
        onClick={() => dispatch(openSidebar({ mode: 'create-column' }))}
      >
        +
      </AddColumnBtn>
    </Wrapper>
  );
});

ColumnList.displayName = 'ColumnList';

export default ColumnList;
