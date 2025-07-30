import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { therapistService } from './service/therapist.service';
import type { UpdateTherapistBasicDetailsCredentials } from './types';
import { axiosGet } from './axios';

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
    mutationFn: async ({ id, credentials, tenant_id }) =>
      therapistService.updateBasicDetails(id, credentials, tenant_id),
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
  options?: UseMutationOptions<Response, AxiosError, { therapist_id: string }>
) => {
  return useMutation({
    mutationFn: async ({ therapist_id }): Promise<Response> =>
      therapistService.getTherapistExperience(therapist_id),
    onError: (error) => {
      console.error('Therapist eXPERIENCE Fetching Failed', error);
    },
    ...options,
  });
};
