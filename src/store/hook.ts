/**
 * Типизированные хуки Redux (useAppDispatch / useAppSelector).
 */
import {
    useDispatch,
    useSelector,
    type TypedUseSelectorHook,
} from 'react-redux'

import type { RootState, AppDispatch } from './store'

// Обычные хуки Redux, но с типами нашего store: подсказки знают поля searchForm и bookingDraft
export const useAppDispatch = () => useDispatch<AppDispatch>()

export const useAppSelector: TypedUseSelectorHook<RootState> =
    useSelector