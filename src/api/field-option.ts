import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { fieldOptionService } from './service/field-option.service';

export const useGetFieldOptionsByType = (
  options?: UseMutationOptions<any, AxiosError, { type: string }>
) => {
  return useMutation({
    mutationFn: async ({ type }: { type: string }) =>
      fieldOptionService.getAllFieldOptionsByType({ type }),
    onError: (error) => {
      console.error('Field Options Fetching Failed', error);
    },
    ...options,
  });
};
