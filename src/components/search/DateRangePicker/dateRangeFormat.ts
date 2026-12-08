import { format, parse } from 'date-fns'

/** Поля Depart / Return — Figma 2182:2635 («1 December 2025»). */
export function formatTicketDate(date: Date): string {
  return format(date, 'd MMMM yyyy')
}

export function parseTicketDate(label: string): Date | undefined {
  const parsed = parse(label, 'd MMMM yyyy', new Date())
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}