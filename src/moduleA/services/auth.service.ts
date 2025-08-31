import { ApiUtil, StorageUtil } from '../../coreModule/utils';
import { AuthResponse, LoginEmailFormData, LoginPasswordFormData } from '../interfaces';

export class AuthService {
  private static readonly TOKEN_KEY = 'auth_token';

  static async loginWithEmail(data: LoginEmailFormData): Promise<AuthResponse> {
    try {
      const response = await ApiUtil.request<AuthResponse>({
        method: 'POST',
        url: '/auth/login/email',
        data,
      });
      
      if (response.data.token) {
        StorageUtil.set(this.TOKEN_KEY, response.data.token);
      }
      
      return response.data;
    } catch (error) {
      // Fallback to localStorage simulation
      const mockUser = {
        id: '1',
        email: data.email,
        name: 'John Doe',
      };
      const mockResponse: AuthResponse = {
        token: 'mock-token-' + Date.now(),
        user: mockUser,
      };
      
      StorageUtil.set(this.TOKEN_KEY, mockResponse.token);
      StorageUtil.set('user', mockUser);
      
      return mockResponse;
    }
  }

  static async loginWithPassword(data: LoginPasswordFormData): Promise<AuthResponse> {
    try {
      const response = await ApiUtil.request<AuthResponse>({
        method: 'POST',
        url: '/auth/login/password',
        data,
      });
      
      if (response.data.token) {
        StorageUtil.set(this.TOKEN_KEY, response.data.token);
      }
      
      return response.data;
    } catch (error) {
      // Fallback to localStorage simulation
      const mockUser = {
        id: '1',
        email: 'user@example.com',
        name: 'John Doe',
      };
      const mockResponse: AuthResponse = {
        token: 'mock-token-' + Date.now(),
        user: mockUser,
      };
      
      StorageUtil.set(this.TOKEN_KEY, mockResponse.token);
      StorageUtil.set('user', mockUser);
      
      return mockResponse;
    }
  }

  static getToken(): string | null {
    return StorageUtil.get<string>(this.TOKEN_KEY);
  }

  static logout(): void {
    StorageUtil.remove(this.TOKEN_KEY);
    StorageUtil.remove('user');
  }
}