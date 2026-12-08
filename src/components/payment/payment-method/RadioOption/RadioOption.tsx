import { type ReactNode } from 'react'
import s from './RadioOption.module.css'

export type RadioOptionVariant = 'panel' | 'row'

export interface RadioOptionProps {
  name: string
  checked?: boolean
  value: string
  label: string
  onChange: (value: string) => void
  children?: ReactNode
  trailing?: ReactNode
  variant?: RadioOptionVariant
  panelNodeId?: string
}

export default function RadioOption({
  name,
  checked,
  value,
  label,
  onChange,
  children,
  trailing,
  variant = 'row',
  panelNodeId,
}: RadioOptionProps) {
  const rootClassName =
    variant === 'panel'
      ? [
          s.radio_btn,
          s.radio_btn_panel,
          checked ? '' : s.radio_btn_panel_collapsed,
        ]
          .filter(Boolean)
          .join(' ')
      : `${s.radio_btn} ${s.radio_btn_row}`

  const panelAttributes =
    variant === 'panel' && panelNodeId
      ? { 'data-node-id': panelNodeId }
      : undefined

  return (
    <div className={rootClassName} {...panelAttributes}>
      <div className={s.control_row}>
        <label className={s.control_label} htmlFor={`${name}-${value}`}>
          <input
            id={`${name}-${value}`}
            className={s.radio_input}
            type="radio"
            name={name}
            value={value}
            checked={checked}
            onChange={() => onChange(value)}
          />
          <span className={s.radio_mark} aria-hidden />
          <span>{label}</span>
        </label>
        {trailing ? <div className={s.trailing}>{trailing}</div> : null}
      </div>

      {checked && children != null ? (
        <div className={s.body}>{children}</div>
      ) : null}
    </div>
  )
}