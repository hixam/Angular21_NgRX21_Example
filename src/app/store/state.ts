import { User, UserModel } from "../domain/user";

export interface AppState {
    count: number;
    user: User;
}

export const initialState: AppState = {
    count: 0,
    user: new UserModel(0, "Empty First Name", "Empty Last Name")
};
