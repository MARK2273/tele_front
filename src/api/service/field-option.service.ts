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
      headers: { tenant_id: '406bd299-1a5c-498e-9014-80efbaa63005' },
      params: { type: data.type },
    });
    return response.data;
  },
};
