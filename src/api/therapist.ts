import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { therapistService } from './service/therapist.service';
import type { UpdateTherapistBasicDetailsCredentials } from './types';

type TherapistBasicDetailsParams = {
  id: string;
  credentials: UpdateTherapistBasicDetailsCredentials;
  tenant_id: string;
};

export const useGetTherapistBasicDetails = (
  options?: UseMutationOptions<
    any,
    AxiosError,
    { id: string; tenant_id: string }
  >
) => {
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
  options?: UseMutationOptions<any, AxiosError, TherapistBasicDetailsParams>
) => {
  return useMutation({
    mutationFn: async ({ id, credentials, tenant_id }) =>
      therapistService.updateBasicDetails(id, credentials, tenant_id),
    ...options,
  });
};
