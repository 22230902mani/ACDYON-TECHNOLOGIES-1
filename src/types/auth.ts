export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  plan?: string;
  role?: string;
  avatarColor?: string;
}

export interface StoredUser extends User {
  passwordHash: string; // Base64 simulated hash for demo isolation
}

export interface SignUpCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
  plan?: string;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
