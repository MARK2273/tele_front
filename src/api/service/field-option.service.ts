import { TENANT_ID } from '@/constants/CommonConstant';
import { axiosGet } from '../axios';
import type { AuthTokens, GetFieldOptionByTypeResponseType } from '../types';

const BASE_PATH = '/field-options';

export const fieldOptionService = {
  getAllFieldOptionsByType: async (data: {
    type: string;
  }): Promise<{
    data: GetFieldOptionByTypeResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosGet(`${BASE_PATH}/type`, {
      headers: { tenant_id: TENANT_ID },
      params: { type: data.type },
    });
    return response.data;
  },
};
