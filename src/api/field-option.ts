import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { fieldOptionService } from './service/field-option.service';

export const useGetFieldOptionsByType = (
  options?: UseMutationOptions<any, AxiosError, { type: string; tenant_id }>
) => {
  return useMutation({
    mutationFn: async ({
      type,
      tenant_id,
    }: {
      type: string;
      tenant_id: string;
    }) => fieldOptionService.getAllFieldOptionsByType({ type, tenant_id }),

    onError: (error) => {
      console.error('Field Options Fetching Failed', error);
    },
    ...options,
  });
};
