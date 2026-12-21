/**
 * Главная: заголовок и форма поиска.
 * Сама страница в Redux ничего не пишет — это делает TicketsSearchForm.
 */
import TicketsSearchForm from '../../search/TicketsSearchForm/TicketsSearchForm.tsx'
import s from './HomePage.module.css'

export default function HomePage() {
  return (
    <main className={s.home} data-node-id="2227-1348">
      <div className={s.hero}>
        {/* Figma 2227:1384 — текст + форма с боковыми отступами 20px */}
        <div className={s.frame_text} data-node-id="2227-1384">
          <div className={s.hero_text}>
            <h1 className={s.title}>Let's Find That Ticket</h1>
            <p className={s.subtitle}>
              before someone
              <br />
              else does
            </p>
          </div>
          <TicketsSearchForm page="home_page" />
        </div>
      </div>
    </main>
  )
}