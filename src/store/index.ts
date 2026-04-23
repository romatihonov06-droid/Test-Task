import { configureStore } from '@reduxjs/toolkit';
import boardReducer from './boardSlice';
import uiReducer from './uiSlice';
import { persistMiddleware } from './persistMiddleware';

export const store = configureStore({
  reducer: {
    board: boardReducer,
    ui: uiReducer,
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(persistMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
