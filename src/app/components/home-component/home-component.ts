import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Actions } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../domain/user';
import { CommonModule } from '@angular/common';
import { loadUsers } from '../../store/users/user.actions';
import * as UserActions from '../../store/users/user.actions';
import * as UserSelectors from '../../store/users/user.selectors';

@Component({
  selector: 'app-home-component',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {

  users$!: Observable<User[]>;
  loading$!: Observable<boolean>;
  loaded$!: Observable<boolean>;
  error$!: Observable<string | null>;
  selectedUserId$!: Observable<number | null>;
  totalUsers$!: Observable<number>;
  selectedUser!: Observable<User | undefined>;

  constructor(private httpClient: HttpClient, private store: Store, private actions$: Actions) {
    this.users$ = this.store.select(UserSelectors.selectAllUsers);
    this.loading$ = this.store.select(UserSelectors.selectUsersLoading);
    this.loaded$ = this.store.select(UserSelectors.selectUsersLoaded);
    this.error$ = this.store.select(UserSelectors.selectUsersError);
    this.selectedUserId$ = this.store.select(UserSelectors.selectSelectedUserId);
    this.totalUsers$ = this.store.select(UserSelectors.selectTotalUsers);
    this.selectedUser = this.store.select(UserSelectors.selectUserByIdSelector);
  }

  ngOnInit() {
    this.store.dispatch(loadUsers());
  }

  dispatchLoadUsers() {
    // Disparar acción para cargar usuarios
    this.store.dispatch(UserActions.loadUsers());

    // Simular respuesta exitosa después de 1 segundo
    setTimeout(() => {
      const mockUsers: User[] = [
        { id: 1, firstName: 'Juan', lastName: 'Pérez', email: 'juan@email.com', age: 30, active: true },
        { id: 2, firstName: 'María', lastName: 'González', email: 'maria@email.com', age: 25, active: true },
        { id: 3, firstName: 'Carlos', lastName: 'Rodríguez', email: 'carlos@email.com', age: 35, active: false }
      ];

      this.store.dispatch(UserActions.loadUsersSuccess({ users: mockUsers }));
    }, 1000);
  }

  dispatchAddUser() {
    const newUser: User = {
      id: Math.floor(Math.random() * 1000) + 10, // ID aleatorio
      firstName: `Usuario${Math.floor(Math.random() * 100)}`,
      lastName: 'Test',
      email: `test${Math.floor(Math.random() * 1000)}@email.com`,
      age: Math.floor(Math.random() * 50) + 18,
      active: Math.random() > 0.5
    };

    this.store.dispatch(UserActions.addUser({ user: newUser }));

    // Simular éxito después de 500ms
    setTimeout(() => {
      this.store.dispatch(UserActions.addUserSuccess({ user: newUser }));
    }, 500);
  }

  dispatchSelectUser(id: number) {
    this.store.dispatch(UserActions.selectUser({ id }));
    this.setSelectedUser(id);
  }

  setActive(id: number){
    this.store.dispatch(UserActions.toggleUserActive({id}));
  }

  setSelectedUser(id: number){
    this.store.dispatch(UserActions.selectUserById({id}));
  }
}

