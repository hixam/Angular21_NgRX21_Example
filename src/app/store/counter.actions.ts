import { createAction } from "@ngrx/store";

// Acción para incrementar
export const increment = createAction('[Counter] Increment');

// Acción para decrementar
export const decrement = createAction('[Counter] Decrement');

// Acción para incrementar por un valor específico (con payload)
export const incrementBy = createAction(
  '[Counter] Increment By',
  (value: number) => ({ value })
);