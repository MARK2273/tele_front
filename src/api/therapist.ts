import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { therapistService } from './service/therapist.service';
import type { UpdateTherapistBasicDetailsCredentials } from './types';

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
    onError: (error) => {
      console.error('Therapist Basic Details Updating Failed', error);
    },
    ...options,
  });
};


export const useUploadTherapistProfilePicture = (
  options?: UseMutationOptions<any, AxiosError, {id:string, credentials:any}>
) => {
  return useMutation({
    mutationFn: async ({ id, credentials }) =>
      therapistService.uploadProfilePic(id, credentials),
    onError: (error) => {
      console.error('Therapist Basic Details Updating Failed', error);
    },
    ...options,
  });
};
