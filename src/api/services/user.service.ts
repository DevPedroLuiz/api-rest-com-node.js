import bcrypt from 'bcryptjs';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // stored hashed
  createdAt: string;
}

// Emulação de banco de dados em memória
let usersModeledDatabase: User[] = [
  {
    id: "user-1",
    name: "Admin",
    email: "admin@api.com",
    password: bcrypt.hashSync("admin123", 10),
    createdAt: new Date().toISOString()
  }
];

export const userService = {
  async findByEmail(email: string): Promise<User | undefined> {
    return usersModeledDatabase.find(u => u.email === email);
  },

  async findById(id: string): Promise<User | undefined> {
    return usersModeledDatabase.find(u => u.id === id);
  },

  async create(data: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const newUser: User = {
      ...data,
      id: "user-" + Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
    };
    usersModeledDatabase.push(newUser);
    return newUser;
  },

  async getAll(): Promise<Omit<User, 'password'>[]> {
    return usersModeledDatabase.map(({ password, ...user }) => user);
  }
};
