/**
 * Календарь дат туда и обратно.
 * Пока пользователь не нажал Apply, даты живут только здесь.
 * Apply вызывает onCommitDeparture / onCommitReturn — родитель пишет их в searchForm.
 */
import { useEffect, useRef, useState } from 'react'
import { isSameDay, startOfToday } from 'date-fns'
import { DayPicker, type DateRange } from 'react-day-picker'
import 'react-day-picker/style.css'
import CalendarIcon from '../icons/CalendarIcon.tsx'
import { formatTicketDate, parseTicketDate } from './dateRangeFormat.ts'
import s from './DateRangePicker.module.css'

interface Props {
  isRoundTrip: boolean
  departureDate: string | null
  returnDate: string | null
  departFieldName?: string
  returnFieldName?: string
  onDatesApplied?: () => void
  onCommitDeparture: (value: string) => void
  onCommitReturn: (value: string | null) => void
}

export default function DateRangePicker({
  isRoundTrip,
  departureDate,
  returnDate,
  departFieldName = 'departure_date',
  returnFieldName = 'return_date',
  onDatesApplied,
  onCommitDeparture,
  onCommitReturn,
}: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  // Черновик календаря. В Redux даты попадут только после Apply
  const [draftRange, setDraftRange] = useState<DateRange | undefined>()
  const [draftSingle, setDraftSingle] = useState<Date | undefined>()

  const departLabel = departureDate ?? ''
  const returnLabel = returnDate ?? ''

  const canApplyRound =
    draftRange?.from != null &&
    draftRange?.to != null &&
    !isSameDay(draftRange.from, draftRange.to)

  const canApplySingle = draftSingle != null
  const canApply = isRoundTrip ? canApplyRound : canApplySingle

  // Клик снаружи календаря закрывает его и не сохраняет незавершённый выбор
  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: MouseEvent) {
      const root = wrapperRef.current
      if (!root?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [open])

  const openPicker = () => {
    if (isRoundTrip) {
      const from = departureDate ? parseTicketDate(departureDate) : undefined
      const to = returnDate ? parseTicketDate(returnDate) : undefined
      setDraftRange(from || to ? { from, to } : undefined)
    } else {
      setDraftSingle(departureDate ? parseTicketDate(departureDate) : undefined)
    }
    setOpen(true)
  }

  const handleReset = () => {
    setDraftRange(undefined)
    setDraftSingle(undefined)
  }

  const handleApply = () => {
    if (!canApply) return
    if (isRoundTrip) {
      onCommitDeparture(formatTicketDate(draftRange!.from!))
      onCommitReturn(formatTicketDate(draftRange!.to!))
    } else {
      onCommitDeparture(formatTicketDate(draftSingle!))
      onCommitReturn(null)
    }
    setOpen(false)
    onDatesApplied?.()
  }

  return (
    <div className={s.wrapper} ref={wrapperRef}>
      <div className={s.dates_row}>
        <button
          type="button"
          className={s.date_field}
          onClick={openPicker}
          aria-expanded={open}
          aria-haspopup="dialog"
        >
          <CalendarIcon className={s.calendar_icon} />
          <span
            className={`${s.date_value} ${departLabel ? '' : s.date_placeholder}`}
          >
            {departLabel || 'Depart'}
          </span>
        </button>

        <button
          type="button"
          className={s.date_field}
          onClick={openPicker}
          disabled={!isRoundTrip}
          aria-expanded={open && isRoundTrip}
          aria-haspopup="dialog"
        >
          <CalendarIcon className={s.calendar_icon} />
          <span
            className={`${s.date_value} ${returnLabel ? '' : s.date_placeholder}`}
          >
            {returnLabel || 'Return'}
          </span>
        </button>
      </div>

      <input
        type="hidden"
        name={departFieldName}
        value={departLabel}
        required
      />
      <input
        type="hidden"
        name={returnFieldName}
        value={returnLabel}
        required={isRoundTrip}
      />

      {open && (
        <div className={s.popover} role="dialog" aria-label="Pick travel dates">
          {isRoundTrip ? (
            <DayPicker
              className={s.day_picker}
              mode="range"
              numberOfMonths={2}
              selected={draftRange}
              onSelect={setDraftRange}
              disabled={{ before: startOfToday() }}
            />
          ) : (
            <DayPicker
              className={s.day_picker}
              mode="single"
              numberOfMonths={2}
              selected={draftSingle}
              onSelect={setDraftSingle}
              disabled={{ before: startOfToday() }}
            />
          )}

          <footer className={s.picker_footer}>
            <button
              type="button"
              className={s.reset_btn}
              onClick={handleReset}
            >
              Reset
            </button>
            <button
              type="button"
              className={s.apply_btn}
              disabled={!canApply}
              onClick={handleApply}
            >
              Apply
            </button>
          </footer>
        </div>
      )}
    </div>
  )
}