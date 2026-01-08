export interface User{
    id: number;
    firstName: string,
    lastName: string,
    email?: string;
    age?: number;
    active?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export class UserModel implements User {
    constructor(
        public id: number,
        public firstName: string,
        public lastName: string,
        public email?: string,
        public age?: number,
        public active: boolean = true,
        public createdAt: Date = new Date(),
        public updatedAt: Date = new Date()
    ) {}

      // Getter para nombre completo
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  // Método para verificar si es adulto
  isAdult(): boolean {
    return (this.age || 0) >= 18;
  }

  // Método para actualizar fecha
  updateTimestamp(): void {
    this.updatedAt = new Date();
  }

  // Factory method para crear instancias
  static create(partialUser: Partial<User>): UserModel {
    return new UserModel(
      partialUser.id || 0,
      partialUser.firstName || '',
      partialUser.lastName || '',
      partialUser.email,
      partialUser.age,
      partialUser.active ?? true,
      partialUser.createdAt || new Date(),
      partialUser.updatedAt || new Date()
    );
  }
}

// Type para crear usuarios sin ID (para formularios)
export type CreateUserDTO = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateUserDTO = Partial<Omit<User, 'id'>>;

