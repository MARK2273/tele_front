import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { therapistService } from './service/therapist.service';
import type { UpdateTherapistBasicDetailsCredentials } from './types';
import { axiosPost, axiosGet } from './axios';

type TherapistBasicDetailsParams = {
  id: string;
  credentials: UpdateTherapistBasicDetailsCredentials;
};

export const useGetTherapistBasicDetails = (
  options?: UseMutationOptions<any, AxiosError, { id: string }>
) => {
  return useMutation({
    mutationFn: async ({ id }) => therapistService.getBasicDetails(id),
    onError: (error) => {
      console.error('Therapist Basic Details Fetching Failed', error);
    },
    ...options,
  });
};

export const useUpdateTherapistBasicDetails = (
  options?: UseMutationOptions<any, AxiosError, TherapistBasicDetailsParams>
) => {
  return useMutation({
    mutationFn: async ({ id, credentials }) =>
      therapistService.updateBasicDetails(id, credentials),
    ...options,
  });
};


export const useGetTherapistByToken = (
  options?: UseMutationOptions<OnboardUserResponse, AxiosError, { token: string }>
) => {
  return useMutation({
    mutationFn: async (token: string): Promise<OnboardUserResponse> => {
      const response = await axiosGet(`user/get-therapist-details?token=${token}`);
      return response.data;
    },
    ...options
  });
};
