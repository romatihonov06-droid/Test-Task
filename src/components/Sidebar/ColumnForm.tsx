import React, { useState } from 'react';
import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '@hooks/useAppDispatch';
import { addColumn, updateColumn } from '@store/boardSlice';
import { closeSidebar } from '@store/uiSlice';
import { selectActiveColumnId, selectColumnById } from '@store/selectors';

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

const ColorRow = styled.div`display: flex; align-items: center; gap: 10px; flex-wrap: wrap;`;

const ColorPicker = styled.input`
  width: 40px;
  height: 40px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  cursor: pointer;
  padding: 0;
  background: none;
`;

const Swatch = styled.button<{ $color: string; $active: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  cursor: pointer;
  border: 2.5px solid ${({ $active }) => ($active ? '#1a1a2e' : 'transparent')};
  transition: border-color 0.12s, transform 0.12s;
  outline: none;

  &:hover { transform: scale(1.15); }
`;

const Preview = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  margin-top: 4px;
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

const PRESET_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4'];

const ColumnForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeColumnId = useAppSelector(selectActiveColumnId);
  const existingColumn = useAppSelector(activeColumnId ? selectColumnById(activeColumnId) : () => undefined);

  const [title, setTitle] = useState(existingColumn?.title ?? '');
  const [color, setColor] = useState(existingColumn?.color ?? '#6366f1');

  const isEdit = Boolean(existingColumn);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (isEdit && activeColumnId) {
      dispatch(updateColumn({ id: activeColumnId, title: title.trim(), color }));
    } else {
      dispatch(addColumn({ title: title.trim(), color }));
    }
    dispatch(closeSidebar());
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Field>
        <Label htmlFor="col-title">Column Title</Label>
        <Input
          id="col-title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter title"
          autoFocus
          maxLength={50}
        />
      </Field>

      <Field>
        <Label>Color</Label>
        <ColorRow>
          <ColorPicker
            type="color"
            value={color}
            aria-label="Pick color"
            onChange={e => setColor(e.target.value)}
          />
          {PRESET_COLORS.map(c => (
            <Swatch
              key={c}
              type="button"
              $color={c}
              $active={color === c}
              aria-label={c}
              onClick={() => setColor(c)}
            />
          ))}
        </ColorRow>
      </Field>

      {title && (
        <Preview $color={color}>
          {title}
        </Preview>
      )}

      <Buttons>
        <Btn type="button" onClick={() => dispatch(closeSidebar())}>Cancel</Btn>
        <Btn $primary type="submit">{isEdit ? 'Save' : 'Create'}</Btn>
      </Buttons>
    </Form>
  );
};

export default ColumnForm;
