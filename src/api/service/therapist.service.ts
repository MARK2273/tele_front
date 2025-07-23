import { axiosGet, axiosPut } from '../axios';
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
      headers: { tenant_id: '406bd299-1a5c-498e-9014-80efbaa63005' },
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
      headers: { tenant_id: '406bd299-1a5c-498e-9014-80efbaa63005' },
    });
    return response.data;
  },
};
