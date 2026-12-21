/**
 * Поля формы поиска: станции, даты, пассажиры.
 */
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// from/to — коды станций NDLS, LJN; в селекте показываем имя
interface SearchState {
    from: string;
    to: string;
    passengers: number;
    isRoundTrip: boolean;
    departureDate: string | null;
    returnDate: string | null
}

const initialState: SearchState = {
    from: '',
    to: '',
    passengers: 1,
    isRoundTrip: true,
    departureDate: null,
    returnDate: null
};

const searchFormSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        // Код станции отправления
        setFrom(state, action: PayloadAction<string>) {
            state.from = action.payload;
        },
        // Код станции прибытия
        setTo(state, action: PayloadAction<string>) {
            state.to = action.payload;
        },
        // Число пассажиров в форме (1–9)
        setPassengers(state, action: PayloadAction<number>) {
            state.passengers = action.payload;
        },
        // One way — дата обратно не нужна
        setIsRoundTrip(state, action: PayloadAction<boolean>) {
            state.isRoundTrip = action.payload;
            if (!action.payload) {
                state.returnDate = null;
            }
        },
        // Дата туда после Apply в календаре
        setDepartureDate(state, action: PayloadAction<string>) {
            state.departureDate = action.payload;
        },
        // Дата обратно или null для one way
        setReturnDate(state, action: PayloadAction<string | null>) {
            state.returnDate = action.payload;
        }
    }
});

export const { setFrom, setTo, setPassengers, setIsRoundTrip, setReturnDate, setDepartureDate } = searchFormSlice.actions;

export default searchFormSlice.reducer;