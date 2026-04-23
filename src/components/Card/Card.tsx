import React, { memo } from 'react';
import styled from 'styled-components';
import { Priority } from '@models/index';
import { useAppDispatch, useAppSelector } from '@hooks/useAppDispatch';
import { deleteCard } from '@store/boardSlice';
import { openSidebar, setDragging } from '@store/uiSlice';
import { selectCardById } from '@store/selectors';

interface Props {
  cardId: string;
  columnId: string;
}

const priorityColors: Record<NonNullable<Priority>, string> = {
  Low: '#10b981',
  Medium: '#f59e0b',
  High: '#ef4444',
};

const priorityLabels: Record<NonNullable<Priority>, string> = {
  Low: 'Low Priority',
  Medium: 'Medium',
  High: 'High Priority',
};

const Wrapper = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 12px 14px;
  cursor: grab;
  user-select: none;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: box-shadow 0.15s, transform 0.15s;
  position: relative;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.cardHover};
    transform: translateY(-1px);
  }

  &:active { cursor: grabbing; }
`;

const PriorityBadge = styled.span<{ $color: string }>`
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  color: ${({ $color }) => $color};
  margin-bottom: 6px;
`;

const CardTitle = styled.div`
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 5px;
  line-height: 1.4;
`;

const CardDesc = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 12px;
  line-height: 1.5;
  word-break: break-word;
`;

const ReadMore = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.accent};
  font-size: 11px;
  cursor: pointer;
  padding: 0;
  margin-top: 4px;
  display: block;

  &:hover { text-decoration: underline; }
`;

const Actions = styled.div`
  display: flex;
  gap: 4px;
  position: absolute;
  top: 8px;
  right: 8px;
  opacity: 0;
  transition: opacity 0.15s;

  ${Wrapper}:hover & { opacity: 1; }
`;

const IconBtn = styled.button`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;
  padding: 3px 6px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: 11px;
  line-height: 1;
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    color: #fff;
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const MAX_DESC = 80;

const Card: React.FC<Props> = memo(({ cardId, columnId }) => {
  const dispatch = useAppDispatch();
  const card = useAppSelector(selectCardById(cardId));

  if (!card) return null;

  const isLong = card.description.length > MAX_DESC;
  const shortDesc = isLong ? card.description.slice(0, MAX_DESC) + '…' : card.description;

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('cardId', cardId);
    e.dataTransfer.setData('sourceColumnId', columnId);
    dispatch(setDragging({ cardId, sourceColumnId: columnId }));
  };

  const handleDragEnd = () => dispatch(setDragging(null));

  return (
    <Wrapper draggable onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <Actions>
        <IconBtn
          aria-label="Редактировать"
          onClick={() => dispatch(openSidebar({ mode: 'edit-card', cardId, columnId }))}
        >
          ✏
        </IconBtn>
        <IconBtn
          aria-label="Удалить"
          onClick={() => dispatch(deleteCard({ cardId, columnId }))}
        >
          ✕
        </IconBtn>
      </Actions>

      {card.priority && (
        <PriorityBadge $color={priorityColors[card.priority as Priority]}>
          {priorityLabels[card.priority as Priority]}
        </PriorityBadge>
      )}

      <CardTitle>{card.title}</CardTitle>

      {card.description && (
        <>
          <CardDesc>{shortDesc}</CardDesc>
          {isLong && (
            <ReadMore onClick={() => dispatch(openSidebar({ mode: 'edit-card', cardId, columnId }))}>
              Read more...
            </ReadMore>
          )}
        </>
      )}
    </Wrapper>
  );
});

Card.displayName = 'Card';

export default Card;
