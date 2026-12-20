/**
 * Состояние формы поиска билетов (города, даты, пассажиры).
 * После F5 обнуляется — по нему проверяем, можно ли открыть результаты и дальше.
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
        setFrom(state, action: PayloadAction<string>) {
            state.from = action.payload;
        },
        setTo(state, action: PayloadAction<string>) {
            state.to = action.payload;
        },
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
        setDepartureDate(state, action: PayloadAction<string>) {
            state.departureDate = action.payload;
        },
        setReturnDate(state, action: PayloadAction<string | null>) {
            state.returnDate = action.payload;
        }
    }
});

export const { setFrom, setTo, setPassengers, setIsRoundTrip, setReturnDate, setDepartureDate } = searchFormSlice.actions;

export default searchFormSlice.reducer;