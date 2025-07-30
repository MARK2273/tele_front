import { axiosGet, axiosPost } from '../axios';
import type { CreateAvilibleSlotParams, GetAvilibleSlotParams } from '../types';





export const calendarService = {
    getAvilibleSlot: async ({ page, limit, therapist_id, date, tenant_id }: GetAvilibleSlotParams): Promise<any> => {
        const response = await axiosGet(`/api/therapist-availability`, {
            headers: {
                tenant_id
            },
            params: {
                page,
                limit,
                therapist_id,
                date,
                session_type: "Virtual"
            }
        });
        return response.data;
    },

    createAvilibleSlot: async ({ data, tenant_id }: CreateAvilibleSlotParams): Promise<GetAvilibleSlotParams[]> => {
        const response = await axiosPost(`/api/therapist-availability`, {
            headers: {
                tenant_id
            },
            data
        });
        return response.data;
    },
};
