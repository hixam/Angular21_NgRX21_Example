import { createAction, props } from "@ngrx/store";
import { User } from "../../domain/user";

// Grupo de acciones para Users
// Convención: [Feature] Action Type

// ========== LOAD USERS ==========
export const loadUsers = createAction(
  '[Users Page] Load Users'
);

export const loadUsersSuccess = createAction(
  '[Users API] Load Users Success',
  props<{ users: User[] }>()  // Payload con usuarios
);

export const loadUsersFailure = createAction(
  '[Users API] Load Users Failure',
  props<{ error: string }>()  // Payload con error
);

// ========== ADD USER ==========
export const addUser = createAction(
  '[Users Page] Add User',
  props<{ user: User }>()  // Payload: usuario a agregar
);

export const addUserSuccess = createAction(
  '[Users API] Add User Success',
  props<{ user: User }>()  // Payload: usuario creado
);

export const addUserFailure = createAction(
  '[Users API] Add User Failure',
  props<{ error: string }>()
);

// ========== UPDATE USER ==========
export const updateUser = createAction(
  '[Users Page] Update User',
  props<{ user: User }>()  // Payload: usuario actualizado
);

export const updateUserSuccess = createAction(
  '[Users API] Update User Success',
  props<{ user: User }>()
);

export const updateUserFailure = createAction(
  '[Users API] Update User Failure',
  props<{ error: string }>()
);

// ===== TOGGLE toggleUserActive ====
export const toggleUserActive  = createAction(
  '[Users Page] toggle User Active',
  props<{ id: number}>()
);

export const toggleUserActiveSuccess  = createAction(
  '[Users Page] toggle User Active',
  props<{ id: number}>()
);

export const toggleUserFaillure  = createAction(
  '[Users Page] toggle User Active',
  props<{ error: string }>()
);

// ========== DELETE USER ==========
export const deleteUser = createAction(
  '[Users Page] Delete User',
  props<{ id: number }>()  // Payload: ID a eliminar
);

export const deleteUserSuccess = createAction(
  '[Users API] Delete User Success',
  props<{ id: number }>()
);

export const deleteUserFailure = createAction(
  '[Users API] Delete User Failure',
  props<{ error: string }>()
);

// ========== SELECT USER ==========
export const selectUser = createAction(
  '[Users Page] Select User',
  props<{ id: number }>()
);

export const clearSelectedUser = createAction(
  '[Users Page] Clear Selected User'
);

export const selectUserById = createAction(
  '[users Page] User Selected By ID',
  props<{ id: number }>()
);