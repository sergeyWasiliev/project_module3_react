/**
 * Выпадающий список станций.
 * Выбранное значение приходит снаружи (из Redux) и уходит обратно через onChange.
 */
import type { Station } from '../../../types/stationsTypes.ts'
import s from './SelectInput.module.css'

interface SelectInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  stations?: Station[]
  isLoading: boolean
  isError: boolean
  emptyOptionLabel: string
  required?: boolean
}

// Первая строка select: загрузка, ошибка или обычная подсказка «Your city»
function resolveEmptyLabel(
  isLoading: boolean,
  isError: boolean,
  emptyOptionLabel: string,
): string {
  if (isLoading) return 'Loading stations…'
  if (isError) return 'Failed to load stations'
  return emptyOptionLabel
}

export default function SelectInput({
  label,
  value,
  onChange,
  stations,
  isLoading,
  isError,
  emptyOptionLabel,
  required = false,
}: SelectInputProps) {
  const disabled = isLoading || isError

  return (
    <label className={s.label}>
      {label}
      <select
        className={s.select}
        value={value}
        required={required}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{resolveEmptyLabel(isLoading, isError, emptyOptionLabel)}</option>
        {stations?.map((station) => (
          <option key={station.code} value={station.code}>
            {station.name}
          </option>
        ))}
      </select>
    </label>
  )
}