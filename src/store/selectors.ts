import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './index';

const selectBoard = (state: RootState) => state.board;
const selectUI = (state: RootState) => state.ui;

export const selectColumnOrder = createSelector(selectBoard, b => b.columnOrder);
export const selectColumns = createSelector(selectBoard, b => b.columns);
export const selectCards = createSelector(selectBoard, b => b.cards);

export const selectColumnById = (id: string) =>
  createSelector(selectColumns, cols => cols[id]);

export const selectCardsByColumn = (columnId: string) =>
  createSelector(selectBoard, board => {
    const col = board.columns[columnId];
    if (!col) return [];
    return col.cardIds.map(id => board.cards[id]).filter(Boolean);
  });

export const selectCardById = (id: string) =>
  createSelector(selectCards, cards => cards[id]);

export const selectSidebarOpen = createSelector(selectUI, ui => ui.sidebarOpen);
export const selectSidebarMode = createSelector(selectUI, ui => ui.sidebarMode);
export const selectActiveCardId = createSelector(selectUI, ui => ui.activeCardId);
export const selectActiveColumnId = createSelector(selectUI, ui => ui.activeColumnId);
export const selectDraggingCardId = createSelector(selectUI, ui => ui.draggingCardId);
export const selectDraggingSourceColumnId = createSelector(selectUI, ui => ui.draggingSourceColumnId);
