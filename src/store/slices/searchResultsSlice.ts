/**
 * Список поездов для экрана результатов.
 * Сюда пишется уже отфильтрованная выдача после поиска.
 */
import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { Train } from "../../types/trainsTypes"

interface TrainsState {
    trains: Train[],
    loading: boolean,
    error: null | string
}

const initialState: TrainsState = {
    trains: [],
    loading: false,
    error: null
}

const trainsSearchResultsSlice = createSlice({
    name: "trainsSearchResults",
    initialState,
    reducers: {
        // Пока качается trains.json или считается фильтр
        setTrainsLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload
            if (action.payload) {
                state.error = null
            }
        },
        // Расписание не скачалось
        setTrainsError(state, action: PayloadAction<string>) {
            state.loading = false
            state.error = action.payload
            state.trains = []
        },
        // Готовый список поездов для выбранных станций и даты
        setTrains(state, action: PayloadAction<Train[]>) {
            state.trains = action.payload
            state.loading = false
            state.error = null
        },
    },
})

export const { setTrainsLoading, setTrainsError, setTrains } = trainsSearchResultsSlice.actions

export default trainsSearchResultsSlice.reducer
