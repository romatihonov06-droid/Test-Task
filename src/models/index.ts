export type Priority = 'Low' | 'Medium' | 'High';

export interface Column {
  id: string;
  title: string;
  color: string;
  cardIds: string[];
  createdAt: number;
}

export interface Card {
  id: string;
  title: string;
  description: string;
  priority: Priority | null;
  createdAt: number;
  updatedAt: number;
}

export interface BoardState {
  columns: Record<string, Column>;
  cards: Record<string, Card>;
  columnOrder: string[];
}

export type SidebarMode = 'create-card' | 'edit-card' | 'create-column' | 'edit-column' | null;

export interface UIState {
  sidebarOpen: boolean;
  sidebarMode: SidebarMode;
  activeCardId: string | null;
  activeColumnId: string | null;
  draggingCardId: string | null;
  draggingSourceColumnId: string | null;
}
