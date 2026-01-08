import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User } from '../domain/user';


@Injectable({ providedIn: 'root' })
export class UserMockService {
  private mockUsers: User[] = [
    { id: 1, firstName: 'Juan', lastName: 'Pérez', email: 'juan@email.com', age: 30, active: true },
    { id: 2, firstName: 'María', lastName: 'González', email: 'maria@email.com', age: 25, active: true },
    { id: 3, firstName: 'Carlos', lastName: 'Rodríguez', email: 'carlos@email.com', age: 35, active: false },
    { id: 4, firstName: 'Ana', lastName: 'Martínez', email: 'ana@email.com', age: 28, active: true },
    { id: 5, firstName: 'Luis', lastName: 'López', email: 'luis@email.com', age: 22, active: true }
  ];

  getUsers(): Observable<User[]> {
    // Simular delay de API
    return of([...this.mockUsers]).pipe(delay(1000));
  }

  getUserById(id: number): Observable<User | undefined> {
    const user = this.mockUsers.find(u => u.id === id);
    return of(user).pipe(delay(500));
  }
}