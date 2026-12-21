/**
 * Строка даты в полях Depart / Return («1 December 2025»).
 */
import { format, parse } from 'date-fns'

// Date → строка в полях календаря
export function formatTicketDate(date: Date): string {
  return format(date, 'd MMMM yyyy')
}

// Строка из store обратно в Date
export function parseTicketDate(label: string): Date | undefined {
  const parsed = parse(label, 'd MMMM yyyy', new Date())
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}