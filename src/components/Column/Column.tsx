import React, { memo, useState } from 'react';
import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '@hooks/useAppDispatch';
import { deleteColumn, updateColumn, moveCard } from '@store/boardSlice';
import { openSidebar } from '@store/uiSlice';
import { selectColumnById, selectCardsByColumn } from '@store/selectors';
import { Card as CardModel } from '@models/index';
import Card from '@components/Card/Card';

interface Props {
  columnId: string;
}

const Wrapper = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: 16px;
  width: 260px;
  min-width: 260px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
  box-shadow: ${({ theme }) => theme.shadows.column};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 100%;
    min-width: unset;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
`;

const TitlePill = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  background: ${({ $color }) => $color};
  border-radius: 999px;
  padding: 6px 12px 6px 8px;
`;

const TitleText = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  cursor: pointer;
`;

const TitleInput = styled.input`
  font-size: 13px;
  font-weight: 700;
  background: rgba(255,255,255,0.25);
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 6px;
  padding: 2px 6px;
  color: #fff;
  outline: none;
  flex: 1;
  min-width: 0;

  &::placeholder { color: rgba(255,255,255,0.7); }
`;

const Badge = styled.span`
  background: rgba(255,255,255,0.3);
  color: #ffffff;
  font-size: 11px;
  border-radius: 999px;
  padding: 1px 7px;
  font-weight: 700;
  flex-shrink: 0;
`;

const AddBtn = styled.button`
  background: rgba(255,255,255,0.25);
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  color: #fff;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s;

  &:hover { background: rgba(255,255,255,0.45); }
`;

const DeleteBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: rgba(255,255,255,0.6);
  font-size: 13px;
  padding: 2px 4px;
  border-radius: 4px;
  flex-shrink: 0;
  line-height: 1;
  transition: color 0.15s;

  &:hover { color: #fff; }
`;

const ColorDot = styled.input`
  width: 18px;
  height: 18px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  background: none;
  flex-shrink: 0;
`;

const CardList = styled.div<{ $isDragOver: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 48px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ $isDragOver, theme }) => ($isDragOver ? theme.colors.border : 'transparent')};
  transition: background 0.15s;
  padding: 2px;
`;

const Column: React.FC<Props> = memo(({ columnId }) => {
  const dispatch = useAppDispatch();
  const column = useAppSelector(selectColumnById(columnId));
  const cards = useAppSelector(selectCardsByColumn(columnId));
  const [dragOver, setDragOver] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState('');

  if (!column) return null;

  const handleTitleEdit = () => {
    setTitleValue(column.title);
    setEditingTitle(true);
  };

  const handleTitleSubmit = () => {
    if (titleValue.trim()) dispatch(updateColumn({ id: columnId, title: titleValue.trim() }));
    setEditingTitle(false);
  };

  const handleDrop = (e: React.DragEvent, targetIndex?: number) => {
    e.preventDefault();
    setDragOver(false);
    const cardId = e.dataTransfer.getData('cardId');
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId');
    if (!cardId || !sourceColumnId) return;
    dispatch(
      moveCard({ cardId, sourceColumnId, targetColumnId: columnId, targetIndex: targetIndex ?? cards.length })
    );
  };

  return (
    <Wrapper>
      <Header>
        <TitlePill $color={column.color}>
          {editingTitle ? (
            <TitleInput
              value={titleValue}
              autoFocus
              onChange={e => setTitleValue(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={e => {
                if (e.key === 'Enter') handleTitleSubmit();
                if (e.key === 'Escape') setEditingTitle(false);
              }}
            />
          ) : (
            <TitleText onDoubleClick={handleTitleEdit} title="Двойной клик для редактирования">
              {column.title}
            </TitleText>
          )}
          <Badge>{cards.length}</Badge>
          <AddBtn
            aria-label="Добавить карточку"
            onClick={() => dispatch(openSidebar({ mode: 'create-card', columnId }))}
          >
            +
          </AddBtn>
        </TitlePill>
        <ColorDot
          type="color"
          value={column.color}
          aria-label="Изменить цвет"
          onChange={e => dispatch(updateColumn({ id: columnId, color: e.target.value }))}
        />
        <DeleteBtn aria-label="Удалить колонку" onClick={() => dispatch(deleteColumn(columnId))}>
          ✕
        </DeleteBtn>
      </Header>

      <CardList
        $isDragOver={dragOver}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => handleDrop(e)}
      >
        {cards.map((card: CardModel, idx: number) => (
          <div
            key={card.id}
            onDragOver={(e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); }}
            onDrop={(e: React.DragEvent) => { e.stopPropagation(); handleDrop(e, idx); }}
          >
            <Card cardId={card.id} columnId={columnId} />
          </div>
        ))}
      </CardList>
    </Wrapper>
  );
});

Column.displayName = 'Column';

export default Column;
