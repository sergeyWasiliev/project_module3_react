/**
 * Станция из внешнего списка: название и код (NDLS, LJN…).
 * В Redux хранится только выбранная строка from/to, не весь список.
 */
export interface Station {
    code: string,
    name: string
}