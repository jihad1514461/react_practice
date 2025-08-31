import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { APP_CONFIG } from '../config';
import { ApiResponse, ApiError } from '../interfaces';

export class ApiUtil {
  private static instance: AxiosInstance;

  static getInstance(): AxiosInstance {
    if (!this.instance) {
      this.instance = axios.create({
        baseURL: APP_CONFIG.api.baseUrl,
        timeout: APP_CONFIG.api.timeout,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      this.setupInterceptors();
    }
    return this.instance;
  }

  private static setupInterceptors(): void {
    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        const apiError: ApiError = {
          message: error.message || 'An error occurred',
          code: error.code,
          status: error.response?.status,
        };
        return Promise.reject(apiError);
      }
    );
  }

  static async request<T>(config: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.getInstance().request(config);
      return {
        data: response.data,
        success: true,
      };
    } catch (error) {
      throw error;
    }
  }
}