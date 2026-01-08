import { createReducer, on, State } from "@ngrx/store";
import { User } from "../../domain/user";
import { initialUserState, UserState } from "./user.state";
import { loadUsers } from "./user.actions";
import * as UserActions from './user.actions';



const updateUserInArray = (users: User[], updatedUser: User): User[] => {
  return users.map(user => user.id === updatedUser.id ? { ...user, ...updatedUser } : user);
};

const findUserById = (users: User[], id: number) : User | undefined => {
  return users.find(u => u.id === id);
};

export const userReducer = createReducer(
  initialUserState,

  // ========== LOAD USERS ==========
  on(UserActions.loadUsers, (state: UserState) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(UserActions.loadUsersSuccess, (state, { users }): UserState => ({
    ...state,
    users,
    loading: false,
    loaded: true,
    error: null
  })),

  on(UserActions.loadUsersFailure, (state, { error }): UserState => ({
    ...state,
    loading: false,
    error
  })),

  // ========== ADD USER ==========
  on(UserActions.addUser, (state): UserState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(UserActions.addUserSuccess, (state, { user }): UserState => ({
    ...state,
    users: [...state.users, user],
    loading: false,
    error: null
  })),

  on(UserActions.addUserFailure, (state, { error }): UserState => ({
    ...state,
    loading: false,
    error
  })),

  // ========== UPDATE USER ==========
  on(UserActions.updateUser, (state): UserState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(UserActions.updateUserSuccess, (state, { user }): UserState => ({
    ...state,
    users: updateUserInArray(state.users, user),
    loading: false,
    error: null
  })),

  on(UserActions.updateUserFailure, (state, { error }): UserState => ({
    ...state,
    loading: false,
    error
  })),
  // ===== TOGGLE toggleUserActive ====
  on(UserActions.toggleUserActive, (state) : UserState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(UserActions.toggleUserActiveSuccess, (state, {id}) : UserState => ({
    ...state,
    users: state.users.map(u => u.id === id ? {...u, ...{active : !u.active}} : u),
    loading: false,
    error: null
  })),
  // ========== DELETE USER ==========
  on(UserActions.deleteUser, (state): UserState => ({
    ...state,
    loading: true,
    error: null
  })),

  on(UserActions.deleteUserSuccess, (state, { id }): UserState => ({
    ...state,
    users: state.users.filter(user => user.id !== id),
    loading: false,
    error: null
  })),

  on(UserActions.deleteUserFailure, (state, { error }): UserState => ({
    ...state,
    loading: false,
    error
  })),

  // ========== SELECT USER ==========
  on(UserActions.selectUser, (state, { id }): UserState => ({
    ...state,
    selectedUserId: id
  })),

  on(UserActions.clearSelectedUser, (state): UserState => ({
    ...state,
    selectedUserId: null
  })),

  on(UserActions.selectUserById, (state, {id}) : UserState => ({
    ...state,
    selectedUser: findUserById(state.users, id)
  }))
);