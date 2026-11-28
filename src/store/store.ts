import { configureStore } from '@reduxjs/toolkit'
import trainsSearchResultsReducer from './slices/searchResultsSlice'
import searchFormReducer from './slices/searchFormSlice.ts'

export const store = configureStore({
    reducer: {
        trainsSearchResults: trainsSearchResultsReducer,
        searchForm: searchFormReducer

    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch