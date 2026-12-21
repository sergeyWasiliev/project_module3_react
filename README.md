# Бронирование ж/д билетов (Module 3)

Учебный проект: форма поиска → список поездов → review → оплата → success.

**Запуск:** `npm install` → `npm run dev`  
**Сборка:** `npm run build`

## Стек

- **React 19** + **TypeScript**, сборка **Vite**
- **React Router** — страницы по URL
- **Redux Toolkit** — то, что пользователь набрал и выбрал по ходу брони (форма поиска, результаты, черновик)
- **TanStack React Query** — один раз тянем с сервера большие JSON (станции и поезда) и держим в кэше
- **date-fns**, **react-day-picker** — даты в форме поиска
- Стили — **CSS Modules**

Точка входа: `src/main.tsx` (Provider, QueryClientProvider, BrowserRouter). Маршруты: `src/App.tsx`.

## Страницы (маршруты)

| URL | Папка | Что на экране |
|-----|--------|----------------|
| `/` | `components/pages/HomePage` | Форма поиска |
| `/search-results` | `SearchResultsPage` | Та же форма + карточки поездов |
| `/review-booking/:train_id/:class_code` | `ReviewBookingPage` | Пассажиры, еда, чек, Book Now |
| `/payment` | `PaymentPage` | Билет, чек, способ оплаты |
| `/success` | `SuccessPage` | Подтверждение и билет |
| `*` | `NotFoundPage` | 404 |

Страницы в `pages/*` — оболочки. Вся вёрстка и логика — в `HomePage` → `TicketsSearchForm`, `ReviewBookingPage` → `ReviewBookingForm`, `PaymentPage` → `PaymentPageContent` и т.д.

Общий layout: `components/layout` (Header, Footer). Footer не на главной и не на 404.

## Данные с API (не наш бэкенд)

Файлы с GitHub (Indian Railway Data):

- `src/api/stationsAPI.ts` — `stations.json`
- `src/api/trainsAPI.ts` — `trains.json`

В поездах оставляем только записи, у которых **номер полностью из цифр** (без `-Slip` и т.п.). В селектах станций показываем **имя**, в store пишем **код** (NDLS, LJN).

В самом JSON **нет классов, цен и свободных мест** — их делаем в `src/utils/searchTrains.ts` (фиксированно от номера поезда и времени в пути, чтобы на review и payment цифры совпадали).

Фильтр станций в форме: в списке только те, куда ходит **не меньше трёх поездов** — `src/utils/stationRoutes.ts`.

## React Query

Используется в `TicketsSearchForm` и `SearchResultsPage`:

- ключ `['stations']` — список станций;
- ключ `['trains']` — расписание; `staleTime: Infinity`, чтобы не качать ~97 МБ заново.

В Redux **целиком** stations/trains не кладём — только то, что нужно для UI после фильтра (результаты поиска в слайсе `trainsSearchResults`).

## Redux (три слайса)

`src/store/store.ts`:

1. **`searchForm`** (`searchFormSlice`) — from/to (коды), даты строками, число пассажиров, one way / round trip. Живёт, пока открыта вкладка; после F5 пусто.

2. **`trainsSearchResults`** (`searchResultsSlice`) — поезда для текущего поиска, loading/error. Пишет `SearchResultsPage` через `searchTrains(...)`.

3. **`bookingDraft`** (`bookingDraftSlice`) — выбранный поезд и класс, массив пассажиров, id блюд, багаж, промокод, флаг `paymentAllowed` (после Book Now на review).

Хуки: `src/store/hook.ts` — `useAppSelector` / `useAppDispatch`.

## Локальный state (useState в компонентах)

Не всё тащим в Redux:

- **Способ оплаты** (карта / PayPal / Bitcoin) — `PaymentMethodBlock`, только на экране оплаты.
- **Календарь** — выбранные даты до кнопки Apply в `DateRangePicker`.
- **Ошибка даты** в форме поиска — `TicketsSearchForm`.
- Промо-поле в чеке управляется из Redux, но UI чека локально держит ввод до Apply.

## Как идёт пользователь по шагам

1. Home: заполняет форму → submit → `/search-results`.
2. Results: клик по классу → `ensureBookingDraft` в Redux → `/review-booking/номер/3A` (например).
3. Review: поезд и класс из **URL**; анкеты и допы — из **bookingDraft**. Submit → `paymentAllowed = true` → `/payment`.
4. Payment: поезд снова ищем по `trainId` + `classCode` из черновика в списке результатов. Book Now → `/success`.

Review опирается на адресную строку; payment и success — на черновик.

## Защиты (редиректы)

- **`SearchFlowLayout`** — без заполненного поиска (from, to, дата туда) нельзя на results/review/payment/success → на `/`. Проверка: `hasSearchSession.ts`.
- **`/payment` и `/success`** — если `paymentAllowed === false`, уводим обратно на review.
- **Review** — битый train/class в URL → `/`.
- В **App** при смене страницы `scrollTo(0, 0)`.

## Валидация полей

- Станции: `required` на `<select>`.
- Даты: в hidden-полях; в `handleSubmit` формы проверяем вручную (нужен Apply в календаре).
- Review: обязательно **Full Name** (`required` на инпуте).
- Поля карты на payment — для вида, на success не проверяем.

## Расчёт чека

`src/components/review-booking/buildBillDetails.ts`:

- база — цена выбранного класса;
- плюс блюда из `mealAddOnItems.ts` по `addedMealIds`;
- плюс багаж (+500), если включён;
- промокоды — `promoCodes.ts` (BOOKNOW, FIRSTTIME);
- CGST/SGST 5% **только от базового билета**, не от еды/багажа.

Тот же расчёт на review (`ReviewBookingForm`) и payment (`PaymentPageContent`). Блок UI — `OffersBillContainer`.

Текст билета на payment/success: `buildPaymentTicketSummary.ts` (имена, возраст, еда, email).

## Структура `src` (коротко)

- `api/` — fetch JSON
- `store/slices/` — Redux
- `utils/` — поиск поездов, станции, формат денег
- `components/search/` — форма и календарь
- `components/search-results/` — карточки поездов
- `components/review-booking/` — review, чек, еда
- `components/payment/` — оплата
- `components/success/` — финальный экран

Старые моки в `store/data/` лежат, в рантайме не подключаются.