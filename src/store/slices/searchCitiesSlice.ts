import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
    from: string;
    to: string;
}

const initialState: SearchState = {
    from: '',
    to: ''
};

const searchCitiesSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setFrom(state, action: PayloadAction<string>) {
            state.from = action.payload;
        },
        setTo(state, action: PayloadAction<string>) {
            state.to = action.payload;
        }
    }
});

export const { setFrom, setTo } = searchCitiesSlice.actions;

export default searchCitiesSlice.reducer;