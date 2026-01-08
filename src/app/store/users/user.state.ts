import { signal } from "@angular/core";
import { User } from "../../domain/user";

export interface UserState {
  users: User[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
  selectedUserId: number | null;
  selectedUser: User | undefined;
}
  
// 2. Estado inicial
export const initialUserState: UserState = {
  users: [],
  loading: false,
  loaded: false,
  error: null,
  selectedUserId: null,
  selectedUser : undefined
};