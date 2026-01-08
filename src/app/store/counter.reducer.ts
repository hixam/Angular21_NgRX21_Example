import { createReducer, on } from "@ngrx/store";
import { AppState, initialState  } from "./state";
import { increment, decrement, incrementBy } from "./counter.actions";

const _counterReducer = createReducer(
    initialState,
    on(increment, state => ({ ...state, count: state.count + 1 })),
    on(decrement, state => ({ ...state, count: state.count - 1 })),
    on(incrementBy, (state, { value }) => ({ ...state, count: state.count + value }))  // Asegúrate de usar 'value' como payload

  );

  export function counterReducer(state: AppState | undefined, action: any) {
    return _counterReducer(state, action);
  }