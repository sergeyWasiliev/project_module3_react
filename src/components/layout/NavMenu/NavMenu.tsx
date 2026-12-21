/**
 * Пункты меню в шапке. На узком экране — бургер и выпадающий список.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import s from './NavMenu.module.css'

const MENU_ITEMS = [
  { id: 'mobile-app', label: 'Mobile App' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
  { id: 'sign-up', label: 'Sign Up', isSignUp: true },
] as const

export default function NavMenu() {
  const navRef = useRef<HTMLElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = useCallback(() => {
    setIsOpen(false)
  }, [])

  const toggleMenu = useCallback(() => {
    setIsOpen((open) => !open)
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    const handlePointerDown = (event: MouseEvent) => {
      const root = navRef.current
      if (root && event.target instanceof Node && !root.contains(event.target)) {
        closeMenu()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [isOpen, closeMenu])

  return (
    <nav ref={navRef} className={s.nav} aria-label="Main">
      <button
        type="button"
        className={s.menu_btn}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="main-nav-list"
        onClick={toggleMenu}
      >
        <span className={s.menu_bar} />
        <span className={`${s.menu_bar} ${s.menu_bar_short}`} />
        <span className={s.menu_bar} />
      </button>

      <ul
        id="main-nav-list"
        className={`${s.list} ${isOpen ? s.list_open : ''}`}
      >
        {MENU_ITEMS.map((item) => (
          <li
            key={item.id}
            className={`${s.item} ${'isSignUp' in item && item.isSignUp ? s.signUp : ''}`}
            role="button"
            tabIndex={0}
            onClick={closeMenu}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                closeMenu()
              }
            }}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </nav>
  )
}