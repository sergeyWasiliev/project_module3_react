/**
 * Единый Redux-store: форма поиска, выдача поездов, черновик брони.
 */
import { configureStore } from '@reduxjs/toolkit'
import trainsSearchResultsReducer from './slices/searchResultsSlice'
import searchFormReducer from './slices/searchFormSlice.ts'
import bookingDraftReducer from './slices/bookingDraftSlice.ts'

export const store = configureStore({
    reducer: {
        trainsSearchResults: trainsSearchResultsReducer,
        searchForm: searchFormReducer,
        bookingDraft: bookingDraftReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch