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
        headers: {
          tenant_id: data.tenant_id
        },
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
    mutationFn: async ({ data, tenant_id }: CreateAvilibleSlotParams): Promise<AvailabilitySlot> => {
      const response = await axiosPost(`/therapist-availability`, {
        headers: {
          tenant_id
        },
        data
      });
      return response.data;
    },

    ...options
  });
};

export const useRemoveAvilibilitySlots = (
  options?: UseMutationOptions<void, AxiosError, { id: string; tenant_id: string }>
) => {
  return useMutation({
    mutationFn: async ({ id, tenant_id }: { id: string; tenant_id: string }): Promise<void> => {
      const response = await axiosDelete(`/therapist-availability/${id}`, {
        headers: {
          tenant_id
        },

      });
      return response.data;
    },

    ...options
  });
};