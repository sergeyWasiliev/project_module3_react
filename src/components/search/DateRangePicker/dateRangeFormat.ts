/**
 * Строка даты в полях формы и обратно в объект Date для календаря.
 * В Redux searchForm дата хранится уже этой строкой, не объектом Date.
 */
import { format, parse } from 'date-fns'

/** Поля Depart / Return: «1 December 2025». */
export function formatTicketDate(date: Date): string {
  return format(date, 'd MMMM yyyy')
}

export function parseTicketDate(label: string): Date | undefined {
  const parsed = parse(label, 'd MMMM yyyy', new Date())
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}