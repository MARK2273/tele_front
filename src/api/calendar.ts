import { useQueryClient, type UseMutationOptions } from "@tanstack/react-query";
import { useMutation, useQuery } from ".";
import { calendarQueryKey } from "./common/calendar.queryKey";
import { axiosGet, axiosPost } from './axios';
import type { CreateAvilibleSlotParams, GetAvilibleSlotParams } from "./types";
import type { AxiosError } from "axios";

export const useGetAvilibilitySlots = (data: GetAvilibleSlotParams, options?: UseMutationOptions<void, AxiosError, void>) => {
    return useQuery({
        queryKey: calendarQueryKey.getAvailabilitySlots(data?.therapist_id),
        queryFn: async (): Promise<any> => {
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
    options?: UseMutationOptions<GetAvilibleSlotParams[], AxiosError, CreateAvilibleSlotParams>
) => {
    return useMutation({
        mutationFn: async ({ data, tenant_id }: CreateAvilibleSlotParams): Promise<GetAvilibleSlotParams[]> => {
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