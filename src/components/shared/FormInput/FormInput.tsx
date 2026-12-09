/**
 * Подпись + поле ввода. Значение контролирует родитель (обычно Redux).
 */
import type { InputHTMLAttributes } from 'react'
import s from './FormInput.module.css'

export interface FormInputProps
  extends Pick<
    InputHTMLAttributes<HTMLInputElement>,
    'autoComplete' | 'required' | 'onBlur' | 'value' | 'onChange'
  > {
  description: string
  type: string
  name: string
  placeholder?: string
  bgColor?: string
  compact?: boolean
}

export default function FormInput({
  description,
  type,
  name,
  placeholder,
  bgColor,
  compact = false,
  autoComplete,
  required,
  onBlur,
  value,
  onChange,
}: FormInputProps) {
  const labelClassName = compact ? `${s.label} ${s.label_compact}` : s.label

  return (
    <label className={labelClassName}>
      <span className={s.label_text}>{description}</span>
      <input
        className={s.input}
        type={type}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        onBlur={onBlur}
        value={value}
        onChange={onChange}
        style={bgColor ? { backgroundColor: bgColor } : undefined}
      />
    </label>
  )
}