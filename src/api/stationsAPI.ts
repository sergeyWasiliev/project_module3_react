/**
 * Загрузка списка станций с GitHub.
 * В Redux пишется только выбранный code: результат кэширует React Query в TicketsSearchForm.
 */
import type { Station } from "../types/stationsTypes";

export const getStations = async (): Promise<Station[]> => {
    const res = await fetch('https://raw.githubusercontent.com/prasenjit-27/Indian-Railway-Data/main/stations.json')

    if(!res.ok){
        throw new Error('Ошибка загрузки страницы')
    }
    const data: Station[] = await res.json();

    // В выпадающем списке станции по алфавиту
    return data.sort((a, b) => a.name.localeCompare(b.name));
}
