import s from './FormInput.module.css'

export interface FormInputProps {
  description: string
  type: string
  name: string
  placeholder: string
  bgColor?: string
}

export default function FormInput({
  description,
  type,
  name,
  placeholder,
  bgColor,
}: FormInputProps) {
  return (
    <label className={s.label}>
      <span className={s.label_text}>{description}</span>
      <input
        className={s.input}
        type={type}
        name={name}
        placeholder={placeholder}
        style={bgColor ? { backgroundColor: bgColor } : undefined}
      />
    </label>
  )
}