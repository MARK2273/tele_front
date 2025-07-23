import axios, { type AxiosRequestConfig } from 'axios';
import { tokenStorage } from './utils/tokenStorage';
import { ROUTES } from '@/constants/routePath';
import { redirectTo } from '@/helper/redirect';
import { toast } from 'react-toastify';

const BASE_URL = import.meta.env.VITE_BASE_URL;

const axiosInstance = axios.create({
  baseURL: BASE_URL || 'http://192.168.14.161:3000/api',
});


// Request interceptor to add auth token
axiosInstance.interceptors.request.use(
  (request) => {
    const accessToken = tokenStorage.getAccessToken();
    if (accessToken) {
      request.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => Promise.reject(error)
);


axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {

    if (error.response?.status === 401) {
      tokenStorage.clearTokens();
      redirectTo(ROUTES.LOGIN.path, { isNewTab: false });
    }
    return Promise.reject(error);
  }
);

// // Response interceptor to handle token refresh
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError) => {
//     const originalRequest: any = error.config;

//     // Check if error is 401 and we haven't already tried to refresh
//     if (
//       error.response?.status === 401 &&
//       originalRequest &&
//       !originalRequest._retry
//     ) {
//       originalRequest._retry = true;

//       try {
//         // Get refresh token
//         const refreshToken = tokenStorage.getRefreshToken();

//         if (!refreshToken) {
//           throw new Error('No refresh token available');
//         }

//         // Call refresh endpoint
//         const response = await axios.post(`${BASE_URL}/refresh`, {
//           refreshToken,
//         });

//         const { accessToken, refreshToken: newRefreshToken } = response.data;

//         // Store new tokens
//         tokenStorage.setTokens({
//           accessToken,
//           refreshToken: newRefreshToken
//         });

//         // Update default headers and retry original request
//         originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
//         return axiosInstance(originalRequest);

//       } catch (refreshError) {
//         console.error('Token refresh failed:', refreshError);

//         // Clear tokens and redirect to login
//         tokenStorage.clearTokens();

//         // Only redirect if we're in a browser environment
//         if (typeof window !== 'undefined') {
//           window.location.href = '/login';
//         }

//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// Export methods that use the configured instance
export const axiosGet = async (url: string, config?: AxiosRequestConfig) => {
  return axiosInstance.get(url, config);
};

export const axiosPost = async (
  url: string,
  { data, ...config }: { data?: any } & AxiosRequestConfig = {}
) => {
  return axiosInstance.post(url, data, config);
};

export const axiosPatch = async (
  url: string,
  { data, ...config }: { data?: any } & AxiosRequestConfig = {}
) => {
  return axiosInstance.patch(url, data, config);
};

export const axiosPut = async (
  url: string,
  { data, ...config }: { data?: any } & AxiosRequestConfig = {}
) => {
  return axiosInstance.put(url, data, config);
};

export const axiosDelete = async (url: string, config?: AxiosRequestConfig) => {
  return axiosInstance.delete(url, config);
};

// Export the configured instance for direct use if needed
export default axiosInstance;
