export interface LoginEmailFormData {
  email: string;
}

export interface LoginPasswordFormData {
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name?: string;
  };
}