/**
 * Корневой каркас приложения: Header, маршруты, Footer на внутренних страницах.
 */
import './App.css'
import s from './App.module.css'
import { useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import SearchFlowLayout from './components/routing/SearchFlowLayout.tsx'
import HomePage from './components/pages/HomePage/HomePage.tsx'
import SearchResultsPage from './components/pages/SearchResultsPage/SearchResultsPage.tsx'
import ReviewBookingPage from './components/pages/ReviewBookingPage/ReviewBookingPage.tsx'
import PaymentPage from './components/pages/PaymentPage/PaymentPage.tsx'
import SuccessPage from './components/pages/SuccessPage/SuccessPage.tsx'
import NotFoundPage from './components/pages/NotFoundPage/NotFoundPage.tsx'
import Header from './components/layout/Header/Header.tsx'
import type { HeaderPage } from './components/layout/Header/Header.tsx'
import Footer from './components/layout/Footer/Footer.tsx'


export default function App() {
    const location = useLocation()
    const isHome = location.pathname === '/'
    // Подвал только на шагах после поиска (не на Home и не на 404)
    const isFooter =
        location.pathname === '/search-results' ||
        location.pathname.startsWith('/review-booking') ||
        location.pathname === '/payment' ||
        location.pathname === '/success'

    const headerPage: HeaderPage = isHome ? 'home_page' : 'all_pages'

    // Новая страница открывается сверху, а не с прошлой прокрутки
    useLayoutEffect(() => {
        window.scrollTo(0, 0)
    }, [location.pathname])

    return (
        <div className={s.app}>
            <Header page={headerPage} />
            <div className={isHome ? undefined : s.content_light}>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    {/* Первый замок: results, review, payment и success только после поиска */}
                    <Route element={<SearchFlowLayout />}>
                        <Route path="/search-results" element={<SearchResultsPage />} />
                        <Route
                            path="/review-booking/:train_id/:class_code"
                            element={<ReviewBookingPage />}
                        />
                        <Route path="/payment" element={<PaymentPage />} />
                        <Route path="/success" element={<SuccessPage />} />
                    </Route>
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </div>
            {isFooter && <Footer />}
        </div>
    )
}