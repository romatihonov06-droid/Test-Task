import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState, SidebarMode } from '@models/index';

const initialState: UIState = {
  sidebarOpen: false,
  sidebarMode: null,
  activeCardId: null,
  activeColumnId: null,
  draggingCardId: null,
  draggingSourceColumnId: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openSidebar(
      state,
      action: PayloadAction<{ mode: SidebarMode; columnId?: string; cardId?: string }>
    ) {
      state.sidebarOpen = true;
      state.sidebarMode = action.payload.mode;
      state.activeColumnId = action.payload.columnId ?? null;
      state.activeCardId = action.payload.cardId ?? null;
    },
    closeSidebar(state) {
      state.sidebarOpen = false;
      state.sidebarMode = null;
      state.activeCardId = null;
      state.activeColumnId = null;
    },
    setDragging(state, action: PayloadAction<{ cardId: string; sourceColumnId: string } | null>) {
      if (action.payload) {
        state.draggingCardId = action.payload.cardId;
        state.draggingSourceColumnId = action.payload.sourceColumnId;
      } else {
        state.draggingCardId = null;
        state.draggingSourceColumnId = null;
      }
    },
  },
});

export const { openSidebar, closeSidebar, setDragging } = uiSlice.actions;
export default uiSlice.reducer;
