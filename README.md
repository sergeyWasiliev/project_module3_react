# Бронирование ж/д билетов (Module 3)

поиск билета → список поездов → review → оплата → success. **без бэкенда**

**Макет:** [Figma — Module 3 React Train Ticket](https://www.figma.com/design/dYoRBMtssFlGNjrBtTAruo/Module-3-React-Train-Ticket--Share-?node-id=2182-1991)

---

## Стек

| Технология | Роль в проекте |
|------------|----------------|
| React 19, TypeScript | UI и типизация |
| Vite | dev и production-сборка |
| React Router | маршрутизация |
| Redux Toolkit | форма поиска, результаты поиска, черновик бронирования |
| TanStack React Query | загрузка и кэш больших JSON (станции, поезда) |
| date-fns, react-day-picker | даты в форме поиска |
| CSS Modules | стили компонентов |

## Запуск и проверка

```bash
npm install
npm run dev
```

Адрес dev-сервера обычно `http://localhost:5173`.

```bash
npm run build    # tsc + vite build
npm run lint     # ESLint
npm run preview  # локальный просмотр dist/
```

Первый раз форма может грузиться долго: скачиваются большие JSON. React Query кладёт их в кэш, чтобы второй раз не качать.

---

## Откуда данные

Тянем только с GitHub, репозиторий [Indian-Railway-Data](https://github.com/prasenjit-27/Indian-Railway-Data). Запросы в `src/api/`:

| Ссылка | Файл в коде | Что внутри |
|--------|-------------|------------|
| [stations.json](https://raw.githubusercontent.com/prasenjit-27/Indian-Railway-Data/main/stations.json) | `stationsAPI.ts` | Список станций: код (NDLS и т.д.), название, штат. Для селектов Departure / Arrival. |
| [trains.json](https://raw.githubusercontent.com/prasenjit-27/Indian-Railway-Data/main/trains.json) | `trainsAPI.ts` | Расписание поездов: номер, станции по маршруту, время. Записи с номером не из цифр (типа `11039-Slip`) отбрасываем. |

**В этих JSON нет** цен, классов 3A/2A/1A, свободных мест, еды, промокодов.

Чтобы сайт всё равно работал как в макете, на фронте дописана логика, которую по сути должен выполнять бэкенд:

- `searchTrains.ts` — по станциям и дате отфильтровать поезда, собрать карточку (классы, цены, Avl/WL).
- `stationRoutes.ts` — в списке станций оставить только те, куда ходит хотя бы 3 поезда (есть переменная можно менять).

---

## Реализованный функционал

### Маршруты

| URL | Назначение |
|-----|------------|
| `/` | Форма поиска |
| `/search-results` | Параметры поиска + список поездов |
| `/review-booking/:train_id/:class_code` | Пассажиры, meal add-ons, offers, чек |
| `/payment` | Сводка билета, чек, способ оплаты |
| `/success` | Подтверждение и итоговый билет |
| `*` | 404 |

Layout: `Header` / `Footer`; footer скрыт на главной и на 404.

### Сквозной сценарий

1. Главная — выбираем станции отправления - прибытия, даты (обязателен **Apply** в календаре), количество пассажиров → **Ticket, Please!**
2. Результаты — клик по блоку класса места→ переход на review с `train_id` и `class_code` в URL
3. Review — динамическое число анкет пассажиров, еда, промокоды/багаж, пересчёт **Bill details** → **Book Now**
4. Payment — тот же чек, выбор метода оплаты (только UI без логики) → переход на success

### Redux и страницы

- `searchForm` — что ввели в поиске (после F5 пропадает).
- `trainsSearchResults` — поезда, которые показали на `/search-results`.
- `bookingDraft` — выбранный поезд/класс, пассажиры, еда, багаж, промокод, можно ли идти на payment.

Review берёт поезд из **URL** (хотя информация о поезде и классе уже есть в Redux оставил считывание из URL для примера)
и из списка результатов. Payment и success — из **черновика** (`findTrainAndTravelClass`).

### Структура `src`

| Папка | Содержание                                           |
|-------|------------------------------------------------------|
| `components/search/` | форма, календарь                                     |
| `components/search-results/` | карточки поездов                                     |
| `components/review-booking/` | review, еда, расчёт чека                             |
| `components/payment/`, `components/success/` | оплата, финальный экран                              |
| `components/shared/` | переиспользуемые блоки (FormInput, checkout actions) |
| `store/slices/` | слайсы Redux                                         |
| `utils/` | поиск, форматирование, хелперы                       |
| `types/` | типы данных (поезд, класс, пассажир)                 |

---