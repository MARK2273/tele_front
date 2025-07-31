import {  type UseMutationOptions } from "@tanstack/react-query";
import { useMutation, useQuery } from ".";
import { calendarQueryKey } from "./common/calendar.queryKey";
import { axiosDelete, axiosGet, axiosPost } from './axios';

import type { AxiosError } from "axios";
import type {
  AvailabilitySlot,
  CreateAvilibleSlotParams,
  GetAvailabilityResponse,
  GetAvilibleSlotParams,
} from '@/api/types.ts';


export const useGetAvilibilitySlots = (data: GetAvilibleSlotParams, options?: UseMutationOptions<void, AxiosError, void>) => {
  return useQuery({
    queryKey: calendarQueryKey.getAvailabilitySlots(data?.therapist_id),
    queryFn: async (): Promise<GetAvailabilityResponse> => {
      const response = await axiosGet(`/therapist-availability`, {
        params: {
          page: data.page,
          limit: data.limit,
          therapist_id: data.therapist_id,
          date: data.date,
          session_type: "Virtual"
        }
      });
      return response.data;
    },
    experimental_prefetchInRender: true,
    ...options,
  });
};

export const useCreateAvilibilitySlots = (
  options?: UseMutationOptions<AvailabilitySlot, AxiosError, CreateAvilibleSlotParams>
) => {
  return useMutation({
    mutationFn: async ({ data}: CreateAvilibleSlotParams): Promise<AvailabilitySlot> => {
      const response = await axiosPost(`/therapist-availability`, {

        data
      });
      return response.data;
    },

    ...options
  });
};

export const useRemoveAvilibilitySlots = (
  options?: UseMutationOptions<void, AxiosError>
) => {
  return useMutation({
    mutationFn: async ({ id }: { id: string[]}): Promise<void> => {
      const response = await axiosDelete(`/therapist-availability`,{
        data:{ids:id}
      });
      return response.data;
    },

    ...options
  });
};

export const useGetAppointments = (
  options?: UseMutationOptions<void, AxiosError, { id: string;  }>
) => {
  return useMutation({
    mutationFn: async (): Promise<void> => {
      const response = await axiosGet(`/appointments`);
      return response.data;
    },

    ...options
  });
};