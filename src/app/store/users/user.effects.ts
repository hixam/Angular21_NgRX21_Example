import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EMPTY } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { loadUsers, loadUsersSuccess, } from './user.actions';
import { User } from '../../domain/user';
import { UserMockService } from '../../services/UserMockService';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private http = inject(HttpClient);
  private userMock = inject(UserMockService);

  loadUser$ = createEffect(() => 
    this.actions$.pipe(
      ofType(loadUsers),
      mergeMap(() => 
        this.userMock.getUsers().pipe(
        //this.http.get<User>('http://localhost:8080/person/login').pipe(
          map(users => loadUsersSuccess({ users })),
          catchError((error) => EMPTY)  // Si hay error, no hacemos nada
        )
      )
    )
  );
}