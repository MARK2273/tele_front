import { useCreateAvilibilitySlots, useGetAvilibilitySlots } from "@/api/calendar"
import type { GetAvilibleSlotParams } from "@/api/types"
import { useDispatch } from "react-redux"
import { useEffect } from "react"
import { setAvilibleSlots } from "@/redux/ducks/calendar"
import { useQueryClient } from "@tanstack/react-query"
import { calendarQueryKey } from "@/api/common/calendar.queryKey"


export const useCalendar = (params: GetAvilibleSlotParams) => {
    const dispatch = useDispatch()
    const queryClient = useQueryClient();

    const { isPending: isLoading, data, isSuccess } = useGetAvilibilitySlots(params)


    const { mutateAsync: createAvilibleSlots,
        isPending: isLoadingCreating,
        error: loginError,
        data: dataCreated,
        isSuccess: isSuccessCreating
    } = useCreateAvilibilitySlots({
        onSuccess: (response, variables) => {
            queryClient.invalidateQueries({
                queryKey: calendarQueryKey.getAvilibilityslots()
            })
            dispatch(setAvilibleSlots(response || []))
        },
    })


    useEffect(() => {
        if ((isSuccess && data)) {
            dispatch(setAvilibleSlots(data))
        }
    }, [isSuccess, data, dispatch])


    return {
        isLoading: isLoadingCreating || isLoading,
        data,
        Error: loginError,
        isSuccess: isSuccess || isSuccessCreating,
        createAvilibleSlots
    }
}