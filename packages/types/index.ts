export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface HealthCheckResponse {
  status: 'ok' | 'error';
  service: string;
  version: string;
  environment: string;
}

export interface ErrorResponse {
  error: string;
  status: number;
  timestamp: string;
  path?: string;
}
