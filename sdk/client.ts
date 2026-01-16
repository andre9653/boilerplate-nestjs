import { client } from './generated/client';
import type { AxiosError } from 'axios';

interface NestJsErrorResponse {
  statusCode: number;
  message: string | string[];
  code?: string;
  timestamp: string;
}

client.interceptors.response.use(
  (response) => response,
  (error: AxiosError<NestJsErrorResponse>) => {
    if (error.response?.data) {
      const errorData = error.response.data;
      
      if (errorData.message) {
        const message = Array.isArray(errorData.message)
          ? errorData.message.join(', ')
          : errorData.message;
        
        error.message = message;
      }
      
      if (errorData.code) {
        error.code = errorData.code;
      }
    }
    
    return Promise.reject(error);
  },
);

export { client };
