import { configureStore } from '@reduxjs/toolkit'
import trainsSearchResultsReducer from './slices/searchResultsSlice'
import searchCitiesReducer from './slices/searchCitiesSlice'

export const store = configureStore({
    reducer: {
        trainsSearchResults: trainsSearchResultsReducer,
        searchCities: searchCitiesReducer

    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch