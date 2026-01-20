export interface LoginData {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  password: string;
  profile_image: File | null;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface User {
  username: string;
  name: string;
  email: string;
  id: number;
  profile_image: string;
  comments_count: number;
  posts_count: number;
}
