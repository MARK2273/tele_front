import { axiosGet, axiosPut } from '../axios';
import type {
  AuthTokens,
  GetTherapistBasicDetailsResponseType,
  UpdateTherapistBasicDetailsCredentials,
  GetTherapistExperienceResponseType,
} from '../types';

const BASE_PATH = '/therapist';
const THERAPIST_EXPERIENCE_PATH = `${BASE_PATH}/experience`;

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
  getTherapistExperience: async (
    therapist_id: string
  ): Promise<{
    therapistData: GetTherapistExperienceResponseType;
    tokens: AuthTokens;
  }> => {
    console.log(therapist_id);
    const response = await axiosGet(
      `${THERAPIST_EXPERIENCE_PATH}/${therapist_id}`
    );
    return response.data;
  },
};
