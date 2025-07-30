import { axiosGet } from '../axios';
import type { AuthTokens, GetFieldOptionByTypeResponseType } from '../types';

const BASE_PATH = '/field-options';

export const fieldOptionService = {
  getAllFieldOptionsByType: async (data: {
    type: string;
    tenant_id: string;
  }): Promise<{
    data: GetFieldOptionByTypeResponseType;
    tokens: AuthTokens;
  }> => {
    const { type, tenant_id } = data;
    const response = await axiosGet(`${BASE_PATH}/type`, {
      headers: { tenant_id },
      params: { type: type },
    });
    return response.data;
  },
};
