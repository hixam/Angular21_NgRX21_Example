import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserState } from "./user.state";

export const selectUserState = createFeatureSelector<UserState>('user')

export const selectAllUsers = createSelector(
    selectUserState,
    (state: UserState) => state.users
);

export const selectUsersLoading = createSelector(
    selectUserState,
    (state) => state.loading
);

export const selectUsersLoaded = createSelector(
    selectUserState,
    (state) => state.loaded
);

export const selectUsersError = createSelector(
    selectUserState,
    (state) => state.error
);

export const selectSelectedUserId = createSelector(
    selectUserState,
    (state) => state.selectedUserId
);

export const selectSelectedUser = createSelector(
    selectAllUsers,
    selectSelectedUserId,
    (users, selectedId) => users.find(u => u.id === selectedId) ?? null
);

export const selectTotalUsers = createSelector(
    selectAllUsers,
    (users) => users.length
);

export const selectActiveUsers = createSelector(
    selectAllUsers,
    (users) => users.filter(user => user.active)
);

export const selectInactiveUsers = createSelector(
    selectAllUsers,
    (users) => users.filter(user => !user.active)
);

export const selectUserByIdSelector = createSelector(
    selectUserState,
    (users) => users.selectedUser
);

// 4. Selectores con cálculos
export const selectUsersStats = createSelector(
    selectAllUsers,
    selectActiveUsers,
    selectInactiveUsers,
    (allUsers, activeUsers, inactiveUsers) => ({
      total: allUsers.length,
      active: activeUsers.length,
      inactive: inactiveUsers.length,
      averageAge: allUsers.length > 0 
        ? allUsers.reduce((sum, user) => sum + (user.age || 0), 0) / allUsers.length
        : 0
    })
  );