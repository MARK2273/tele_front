import { useQueryClient, type UseMutationOptions } from "@tanstack/react-query";
import { useMutation, useQuery } from ".";
import { calendarQueryKey } from "./common/calendar.queryKey";
import { calendarService } from "./service/calendar.service";
import type { CreateAvilibleSlotParams, GetAvilibleSlotParams } from "./types";
import type { AxiosError } from "axios";


export const useGetAvilibilitySlots = (data: GetAvilibleSlotParams, options?: UseMutationOptions<void, AxiosError, void>) => {
    return useQuery({
        queryKey: calendarQueryKey.getAvilibilityslots(data.therapist_id),
        queryFn: () => calendarService.getAvilibleSlot(data) as any,
        select: (res: any) => res?.data,
        experimental_prefetchInRender: true,
        ...options,
    });
};

export const useCreateAvilibilitySlots = (
    options?: UseMutationOptions<GetAvilibleSlotParams[], AxiosError, CreateAvilibleSlotParams>
) => {

    return useMutation({
        mutationFn: calendarService.createAvilibleSlot,
        onError: (error: AxiosError, variables) => {
            console.error('Failed to create slot:', error);
            // Handle error (show toast, etc.)
        },
        ...options
    });
};
