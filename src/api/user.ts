import { type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useMutation } from '.';
import { userService } from './service/user.service';

export const useUploadUserProfilePicture = (
  options?: UseMutationOptions<
    any,
    AxiosError,
    { id: string; credentials: any }
  >
) => {
  return useMutation({
    mutationFn: async ({ id, credentials }) =>
      userService.uploadProfilePic(id, credentials),
    ...options,
  });
};

export const useUpdateUser = (
  options?: UseMutationOptions<
    any,
    AxiosError,
    { id: string; credentials: any }
  >
) => {
  return useMutation({
    mutationFn: async ({ id, credentials }) =>
      userService.update(id, credentials),
    ...options,
  });
};
