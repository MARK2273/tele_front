import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

interface CalendarState {
    avilbleSlots: any[];
    appointments: any[];
    selectedSlots: any[];
    selectedAppointments: any[];
}

const initialState: CalendarState = {
    avilbleSlots: [],
    appointments: [],
    selectedSlots: [],
    selectedAppointments: []
};

const calendar = createSlice({
    name: 'calendar',
    initialState,
    reducers: {
        setAvilibleSlots: (state, action: PayloadAction<any[]>) => {
            state.avilbleSlots = action.payload;
        },
        setAppointments: (state, action: PayloadAction<any[]>) => {
            state.appointments = action.payload;
        },
        setSelectedSlots: (state, action: PayloadAction<any[]>) => {
            state.selectedSlots = action.payload;
        },
        setSelectedAppointments: (state, action: PayloadAction<any[]>) => {
            state.selectedAppointments = action.payload;
        },
        addSelectedSlot: (state, action: PayloadAction<any>) => {
            state.selectedSlots.push(action.payload);
        },
        removeSelectedSlot: (state, action: PayloadAction<any>) => {
            state.selectedSlots = state.selectedSlots.filter(slot => slot.id !== action.payload.id);
        },
        clearSelectedSlots: (state) => {
            state.selectedSlots = [];
        },
    },
});


export const selectSelectedSlots = (state: { calendar: CalendarState }) => state.calendar.selectedSlots;
export const selectSelectedAppointments = (state: { calendar: CalendarState }) => state.calendar.selectedAppointments;

export const {
    setAvilibleSlots,
    setAppointments,
    setSelectedSlots,
    setSelectedAppointments,
    addSelectedSlot,
    removeSelectedSlot,
    clearSelectedSlots
} = calendar.actions;

export default calendar.reducer;