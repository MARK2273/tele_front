import { axiosGet, axiosPut } from '../axios';
import type {
  AuthTokens,
  GetTherapistBasicDetailsResponseType,
  UpdateTherapistBasicDetailsCredentials,
} from '../types';

const BASE_PATH = '/therapist';

export const therapistService = {
  getBasicDetails: async (
    id: string,
    tenant_id: string
    // Improve
  ): Promise<{
    therapistData: GetTherapistBasicDetailsResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosGet(`${BASE_PATH}/basic-details/${id}`, {
      headers: { tenant_id },
    });
    return response.data;
  },
  updateBasicDetails: async (
    id: string,
    credentials: UpdateTherapistBasicDetailsCredentials,
    tenant_id: string
    // Improve
  ): Promise<{
    therapistData: GetTherapistBasicDetailsResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosPut(`${BASE_PATH}/basic-details/${id}`, {
      data: credentials,
      headers: { tenant_id },
    });
    return response.data;
  },
};
