import { axiosGet } from '../axios';
import type { AuthTokens, GetLanguagesResponseType } from '../types';

const BASE_PATH = '/language';

export const languageService = {
  getLanguages: async (): Promise<{
    data: GetLanguagesResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosGet(`${BASE_PATH}`);
    return response.data;
  },
};
