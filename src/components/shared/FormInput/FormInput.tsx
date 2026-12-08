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
}

export default function FormInput({
  description,
  type,
  name,
  placeholder,
  bgColor,
  autoComplete,
  required,
  onBlur,
  value,
  onChange,
}: FormInputProps) {
  return (
    <label className={s.label}>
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