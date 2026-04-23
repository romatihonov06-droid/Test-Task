import React, { useState } from 'react';
import styled from 'styled-components';
import { Priority } from '@models/index';
import { useAppDispatch, useAppSelector } from '@hooks/useAppDispatch';
import { addCard, updateCard } from '@store/boardSlice';
import { closeSidebar } from '@store/uiSlice';
import { selectActiveCardId, selectActiveColumnId, selectCardById } from '@store/selectors';

const Form = styled.form`display: flex; flex-direction: column; gap: 14px;`;

const Field = styled.div`display: flex; flex-direction: column; gap: 6px;`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;

  &:focus { border-color: ${({ theme }) => theme.colors.accent}; }
  &::placeholder { color: ${({ theme }) => theme.colors.text.muted}; }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 14px;
  resize: vertical;
  min-height: 100px;
  outline: none;
  transition: border-color 0.15s;

  &:focus { border-color: ${({ theme }) => theme.colors.accent}; }
  &::placeholder { color: ${({ theme }) => theme.colors.text.muted}; }
`;

const PriorityRow = styled.div`display: flex; gap: 8px;`;

const PriorityChip = styled.button<{ $color: string; $active: boolean }>`
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  border: 1.5px solid ${({ $color, $active }) => ($active ? $color : 'transparent')};
  background: ${({ $color, $active }) => ($active ? $color + '20' : '#f3f4f6')};
  color: ${({ $color, $active }) => ($active ? $color : '#6b7280')};
  transition: all 0.15s;

  &:hover {
    border-color: ${({ $color }) => $color};
    color: ${({ $color }) => $color};
    background: ${({ $color }) => $color}15;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 4px;
`;

const Btn = styled.button<{ $primary?: boolean }>`
  padding: 9px 20px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1.5px solid ${({ $primary, theme }) => ($primary ? theme.colors.accent : theme.colors.border)};
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  background: ${({ $primary, theme }) => ($primary ? theme.colors.accent : theme.colors.surface)};
  color: ${({ $primary, theme }) => ($primary ? '#fff' : theme.colors.text.secondary)};
  transition: opacity 0.15s;

  &:hover { opacity: 0.85; }
`;

const PRIORITIES: Priority[] = ['Low', 'Medium', 'High'];
const PRIORITY_COLORS: Record<Priority, string> = { Low: '#10b981', Medium: '#f59e0b', High: '#ef4444' };

const CardForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeCardId = useAppSelector(selectActiveCardId);
  const activeColumnId = useAppSelector(selectActiveColumnId);
  const existingCard = useAppSelector(activeCardId ? selectCardById(activeCardId) : () => undefined);

  const [title, setTitle] = useState(existingCard?.title ?? '');
  const [description, setDescription] = useState(existingCard?.description ?? '');
  const [priority, setPriority] = useState<Priority | null>(existingCard?.priority ?? null);

  const isEdit = Boolean(existingCard);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const data = { title: title.trim(), description: description.trim(), priority };
    if (isEdit && activeCardId) {
      dispatch(updateCard({ id: activeCardId, ...data }));
    } else if (activeColumnId) {
      dispatch(addCard({ columnId: activeColumnId, ...data }));
    }
    dispatch(closeSidebar());
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Field>
        <Label htmlFor="card-priority-field">Priority</Label>
        <PriorityRow>
          {PRIORITIES.map(p => (
            <PriorityChip
              key={p}
              type="button"
              $color={PRIORITY_COLORS[p]}
              $active={priority === p}
              onClick={() => setPriority(prev => (prev === p ? null : p))}
            >
              {p}
            </PriorityChip>
          ))}
        </PriorityRow>
      </Field>

      <Field>
        <Label htmlFor="card-title">Task Title</Label>
        <Input
          id="card-title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Add description"
          autoFocus
          maxLength={100}
        />
      </Field>

      <Field>
        <Label htmlFor="card-desc">Description</Label>
        <Textarea
          id="card-desc"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Add description"
          maxLength={500}
        />
      </Field>

      <Buttons>
        <Btn type="button" onClick={() => dispatch(closeSidebar())}>Cancel</Btn>
        <Btn $primary type="submit">Save</Btn>
      </Buttons>
    </Form>
  );
};

export default CardForm;
