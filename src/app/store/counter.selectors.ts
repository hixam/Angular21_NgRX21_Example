import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from './state';
import { UserState } from './users/user.state';

// Selecciona el estado completo
export const selectCounterState = createFeatureSelector<AppState>('count');
// Selecciona solo el valor de 'count'
export const selectCount = createSelector(
  selectCounterState,
  (state: AppState) => state.count
);

