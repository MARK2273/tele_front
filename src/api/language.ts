import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { languageService } from './service/language.service';

export const useGetLanguages = (
  options?: UseMutationOptions<any, AxiosError>
) => {
  return useMutation({
    mutationFn: async () => languageService.getLanguages(),
    onError: (error) => {
      console.error('Languages Fetching Failed', error);
    },
    ...options,
  });
};
