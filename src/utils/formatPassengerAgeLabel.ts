/**
 * Считает возраст по дате рождения и возвращает подпись вида «24 Yrs».
 * Если даты нет или она неверная — undefined, возраст на payment не показываем.
 */
// Подпись возраста на payment/success
export function formatPassengerAgeLabel(dateOfBirth: string): string | undefined {
  if (!dateOfBirth) {
    return undefined
  }

  const born = new Date(dateOfBirth)
  if (Number.isNaN(born.getTime())) {
    return undefined
  }

  const today = new Date()
  let age = today.getFullYear() - born.getFullYear()
  // День рождения в этом году ещё не наступил — полный год не считаем
  const monthDiff = today.getMonth() - born.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < born.getDate())) {
    age -= 1
  }

  if (age < 0 || age > 120) {
    return undefined
  }

  return `${age} Yrs`
}