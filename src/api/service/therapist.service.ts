import { TENANT_ID } from '@/constants/CommonConstant';
import { axiosGet, axiosPost, axiosPut } from '../axios';
import type {
  AuthTokens,
  GetTherapistBasicDetailsResponseType,
  UpdateTherapistBasicDetailsCredentials,
} from '../types';

const BASE_PATH = '/therapist';

export const therapistService = {
  getBasicDetails: async (
    id: string
    // Improve
  ): Promise<{
    therapistData: GetTherapistBasicDetailsResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosGet(`${BASE_PATH}/basic-details/${id}`, {
      headers: { tenant_id: TENANT_ID },
    });
    return response.data;
  },
  updateBasicDetails: async (
    id: string,
    credentials: UpdateTherapistBasicDetailsCredentials
    // Improve
  ): Promise<{
    therapistData: GetTherapistBasicDetailsResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosPut(`${BASE_PATH}/basic-details/${id}`, {
      data: credentials,
      headers: { tenant_id: TENANT_ID },
    });
    return response.data;
  },
  uploadProfilePic: async (
    id: string,
    credentials: any
    // Improve
  ): Promise<{
    therapistData: GetTherapistBasicDetailsResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosPost(`${BASE_PATH}/upload/${id}`, {
      data: credentials,
      headers: { tenant_id: TENANT_ID },
    });
    return response.data;
  },
};
