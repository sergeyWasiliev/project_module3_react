/**
 * Станция из внешнего списка: название и код (NDLS, LJN…).
 * В Redux хранится код from/to, в селекте показывается name.
 */
export interface Station {
    code: string,
    name: string
}