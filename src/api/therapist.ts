import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { axiosGet } from './axios';
import { therapistService } from './service/therapist.service';
import type {
  CreateOrUpdateTherapistExperienceReturnType,
  CreateTherapistExperiencePayloadType,
  UpdateTherapistBasicDetailsCredentials,
  UpdateTherapistExperiencePayloadType,
} from './types';

type TherapistBasicDetailsParams = {
  id: string;
  credentials: UpdateTherapistBasicDetailsCredentials;
  tenant_id: string;
};

export const useGetTherapistBasicDetails = (
  options?: UseMutationOptions<
    Response,
    AxiosError,
    { id: string; tenant_id: string }
  >
): Promise<Response> => {
  return useMutation({
    mutationFn: async ({ id, tenant_id }) =>
      therapistService.getBasicDetails(id, tenant_id),
    onError: (error) => {
      console.error('Therapist Basic Details Fetching Failed', error);
    },
    ...options,
  });
};

export const useUpdateTherapistBasicDetails = (
  options?: UseMutationOptions<
    Response,
    AxiosError,
    TherapistBasicDetailsParams
  >
): Promise<Response> => {
  return useMutation({
    mutationFn: async ({ id, credentials }) =>
      therapistService.updateBasicDetails(id, credentials),
    ...options,
  });
};

export const useGetTherapistByToken = (
  options?: UseMutationOptions<
    OnboardUserResponse,
    AxiosError,
    { token: string }
  >
) => {
  return useMutation({
    mutationFn: async (token: string): Promise<OnboardUserResponse> => {
      const response = await axiosGet(
        `user/get-therapist-details?token=${token}`
      );
      return response.data;
    },
    ...options,
  });
};

export const useGetTherapistExperience = (
  options?: UseMutationOptions<Response, AxiosError, { experience_id: string }>
) => {
  return useMutation({
    mutationFn: async ({ experience_id }): Promise<Response> =>
      therapistService.getTherapistExperience(experience_id),
    onError: (error) => {
      console.error('Therapist Experience Fetching Failed', error);
    },
    ...options,
  });
};
export const useGetAllTherapistExperience = (
  options?: UseMutationOptions<Response, AxiosError, { therapist_id: string }>
) => {
  return useMutation({
    mutationFn: async ({ therapist_id }): Promise<Response> =>
      therapistService.getAllTherapistExperience(therapist_id),
    onError: (error) => {
      console.error('Therapist Experience Fetching Failed', error);
    },
    ...options,
  });
};

export const useCreateTherapistExperience = (
  options?: UseMutationOptions<
    Response,
    AxiosError,
    { therapist_id: string; data: CreateTherapistExperiencePayloadType }
  >
) => {
  return useMutation({
    mutationFn: async ({ therapist_id, data }): Promise<Response> =>
      therapistService.createTherapistExperience(therapist_id, data),
    onError: (error) => {
      console.error('Therapist Experience creation Failed', error);
    },
    ...options,
  });
};

export const useUpdateTherapistExperience = (
  options?: UseMutationOptions<
    Response,
    AxiosError,
    { experience_id: string; data: UpdateTherapistExperiencePayloadType }
  >
) => {
  return useMutation({
    mutationFn: async ({
      experience_id,
      data,
    }): Promise<CreateOrUpdateTherapistExperienceReturnType> =>
      therapistService.updateTherapistExperience(experience_id, data),
    onError: (error) => {
      console.error('Therapist Experience update Failed', error);
    },
    ...options,
  });
};

export const useDeleteTherapistExperience = (
  options?: UseMutationOptions<Response, AxiosError, { experience_id: string }>
) => {
  return useMutation({
    mutationFn: async ({ experience_id }): Promise<Response> =>
      therapistService.deleteTherapistExperience(experience_id),
    onError: (error) => {
      console.error('Therapist Experience delete Failed', error);
    },
    ...options,
  });
};
