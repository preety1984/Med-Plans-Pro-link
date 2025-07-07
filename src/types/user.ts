
export interface User {
  id: string;
  email: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  age?: number;
  gender?: string;
  address?: string;
  city?: string;
  country?: string;
  role: 'admin' | 'user';
  createdAt?: string;
}
