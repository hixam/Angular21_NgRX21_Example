import { Injectable, signal } from '@angular/core';
import { User, UserModel } from '../domain/user';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userList : User[] = [
    new UserModel(1, "John", "Wayne"),
    new UserModel(2, "Jane", "Lombook"),
    new UserModel(3, "Jim", "Carter"),
    new UserModel(4, "Jill", "Will"),
    new UserModel(5, "Jack", "Panama"),
    new UserModel(6, "Hicham", "Az"),
    new UserModel(7, "Marc", "Puig")
  ];

 private usersSignal = signal<User[]>(this.userList);

  private observableUsers = new BehaviorSubject<User[]>(this.usersSignal());
  

  addUser(user: User) {
    this.usersSignal.update(users => [...users, user]);
  }

  getUsers() {
    return this.usersSignal();
  }

  getUsersAsObservable() : Observable<User[]> {
    return of(this.usersSignal()).pipe(delay(3000));
  }

  updateUsersAsObservable(user: User) : Observable<User[]> {
    this.observableUsers.next([...this.observableUsers.value, user]);
    return this.observableUsers;
  }

  
}
