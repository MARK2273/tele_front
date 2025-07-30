import { axiosPut } from '../axios';
import type { AuthTokens } from '../types';

const BASE_PATH = '/user';

export const userService = {
  uploadProfilePic: async (
    id: string,
    credentials: any
    // Improve
  ): Promise<{
    res: any;
    tokens: AuthTokens;
  }> => {
    const response = await axiosPut(`${BASE_PATH}/upload/${id}`, {
      data: credentials,
    });
    return response.data;
  },
  update: async (
    id: string,
    credentials: any
    // Improve
  ): Promise<{
    res: any;
    tokens: AuthTokens;
  }> => {
    const response = await axiosPut(`${BASE_PATH}/update/${id}`, {
      data: credentials,
    });
    return response.data;
  },
};
