import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { BoardState, Column, Card, Priority } from '@models/index';

const STORAGE_KEY = 'kanban-board';

const defaultState: BoardState = {
  columns: {
    'col-todo': { id: 'col-todo', title: 'To Do', color: '#7C3AED', cardIds: [], createdAt: Date.now() },
    'col-inprogress': { id: 'col-inprogress', title: 'In Progress', color: '#EA580C', cardIds: [], createdAt: Date.now() },
    'col-done': { id: 'col-done', title: 'Done', color: '#16A34A', cardIds: [], createdAt: Date.now() },
  },
  cards: {},
  columnOrder: ['col-todo', 'col-inprogress', 'col-done'],
};

export function loadState(): BoardState | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as BoardState;
  } catch {
    return undefined;
  }
}

const initialState: BoardState = loadState() ?? defaultState;

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    addColumn(state, action: PayloadAction<{ title: string; color: string }>) {
      const id = uuidv4();
      const col: Column = {
        id,
        title: action.payload.title.trim(),
        color: action.payload.color,
        cardIds: [],
        createdAt: Date.now(),
      };
      state.columns[id] = col;
      state.columnOrder.push(id);
    },
    deleteColumn(state, action: PayloadAction<string>) {
      const col = state.columns[action.payload];
      if (!col) return;
      col.cardIds.forEach(cid => { delete state.cards[cid]; });
      delete state.columns[action.payload];
      state.columnOrder = state.columnOrder.filter(id => id !== action.payload);
    },
    updateColumn(state, action: PayloadAction<{ id: string; title?: string; color?: string }>) {
      const col = state.columns[action.payload.id];
      if (!col) return;
      if (action.payload.title !== undefined) col.title = action.payload.title.trim();
      if (action.payload.color !== undefined) col.color = action.payload.color;
    },
    addCard(
      state,
      action: PayloadAction<{ columnId: string; title: string; description: string; priority?: Priority | null }>
    ) {
      const { columnId, title, description, priority } = action.payload;
      const col = state.columns[columnId];
      if (!col) return;
      const now = Date.now();
      const id = uuidv4();
      const card: Card = {
        id,
        title: title.trim(),
        description: description.trim(),
        priority: priority ?? null,
        createdAt: now,
        updatedAt: now,
      };
      state.cards[id] = card;
      col.cardIds.push(id);
    },
    updateCard(
      state,
      action: PayloadAction<{ id: string; title: string; description: string; priority?: Priority | null }>
    ) {
      const card = state.cards[action.payload.id];
      if (!card) return;
      card.title = action.payload.title.trim();
      card.description = action.payload.description.trim();
      card.priority = action.payload.priority ?? null;
      card.updatedAt = Date.now();
    },
    deleteCard(state, action: PayloadAction<{ cardId: string; columnId: string }>) {
      const { cardId, columnId } = action.payload;
      delete state.cards[cardId];
      const col = state.columns[columnId];
      if (col) col.cardIds = col.cardIds.filter(id => id !== cardId);
    },
    moveCard(
      state,
      action: PayloadAction<{ cardId: string; sourceColumnId: string; targetColumnId: string; targetIndex?: number }>
    ) {
      const { cardId, sourceColumnId, targetColumnId, targetIndex } = action.payload;
      if (sourceColumnId === targetColumnId) return;
      const src = state.columns[sourceColumnId];
      const tgt = state.columns[targetColumnId];
      if (!src || !tgt || !state.cards[cardId]) return;
      src.cardIds = src.cardIds.filter(id => id !== cardId);
      const idx = targetIndex ?? tgt.cardIds.length;
      tgt.cardIds.splice(idx, 0, cardId);
    },
    reorderCard(
      state,
      action: PayloadAction<{ columnId: string; fromIndex: number; toIndex: number }>
    ) {
      const { columnId, fromIndex, toIndex } = action.payload;
      const col = state.columns[columnId];
      if (!col) return;
      const [moved] = col.cardIds.splice(fromIndex, 1);
      col.cardIds.splice(toIndex, 0, moved);
    },
  },
});

export const { addColumn, deleteColumn, updateColumn, addCard, updateCard, deleteCard, moveCard, reorderCard } =
  boardSlice.actions;
export default boardSlice.reducer;
