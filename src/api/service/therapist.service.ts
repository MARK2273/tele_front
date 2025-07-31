import { axiosDelete, axiosGet, axiosPost, axiosPut } from '../axios';
import type {
  AuthTokens,
  CreateOrUpdateTherapistExperienceReturnType,
  CreateTherapistExperiencePayloadType,
  GetAllTherapistExperienceResponseType,
  GetTherapistBasicDetailsResponseType,
  GetTherapistExperienceResponseType,
  UpdateTherapistBasicDetailsCredentials,
  UpdateTherapistExperiencePayloadType,
} from '../types';

const BASE_PATH = '/therapist';
const THERAPIST_EXPERIENCE_PATH = `${BASE_PATH}/experience`;

export const therapistService = {
  getBasicDetails: async (
    id: string
    // Improve
  ): Promise<{
    therapistData: GetTherapistBasicDetailsResponseType;
    tokens: AuthTokens;
  }> => {
    const response = await axiosGet(`${BASE_PATH}/basic-details/${id}`);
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
    });
    return response.data;
  },
  getTherapistExperience: async (
    experience_id: string
  ): Promise<{ data: GetTherapistExperienceResponseType }> => {
    const response = await axiosGet(
      `${THERAPIST_EXPERIENCE_PATH}/${experience_id}`
    );
    return response.data;
  },
  getAllTherapistExperience: async (
    therapist_id: string
  ): Promise<{ data: GetAllTherapistExperienceResponseType[] }> => {
    const response = await axiosGet(
      `${THERAPIST_EXPERIENCE_PATH}/getAll/${therapist_id}`
    );
    return response.data;
  },
  createTherapistExperience: async (
    therapist_id: string,
    data: CreateTherapistExperiencePayloadType
  ): Promise<{ data: GetAllTherapistExperienceResponseType[] }> => {
    const response = await axiosPost(
      `${THERAPIST_EXPERIENCE_PATH}/${therapist_id}`,
      {
        data,
      }
    );
    return response.data;
  },
  updateTherapistExperience: async (
    therapist_id: string,
    data: UpdateTherapistExperiencePayloadType
  ): Promise<{ data: CreateOrUpdateTherapistExperienceReturnType }> => {
    const response = await axiosPut(
      `${THERAPIST_EXPERIENCE_PATH}/${therapist_id}`,
      {
        data,
      }
    );
    return response.data;
  },
  deleteTherapistExperience: async (experience_id: string): Promise<any> => {
    const response = await axiosDelete(
      `${THERAPIST_EXPERIENCE_PATH}/${experience_id}`
    );
    return response.data;
  },
};
