import { Middleware } from '@reduxjs/toolkit';
import { RootState } from './index';

const STORAGE_KEY = 'kanban-board';

export const persistMiddleware: Middleware = store => next => action => {
  const result = next(action);
  try {
    const state = store.getState() as RootState;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.board));
  } catch (err) {
    console.warn('localStorage write failed:', err);
  }
  return result;
};
