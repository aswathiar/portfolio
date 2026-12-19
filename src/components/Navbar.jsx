import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'motion/react'
import useActiveSection from '../hooks/useActiveSection.js'
import Logo from './Logo.jsx'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const sectionIds = navLinks.map((link) => link.id)

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)
  const navRef = useRef(null)

  const linkClass = (id) =>
    `transition-colors hover:text-white ${
      activeId === id ? 'text-accent' : 'text-muted'
    }`

 
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    if (menuOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

 
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={navRef}
        className="sticky top-0 z-50 border-b border-white/10 bg-bg/80 backdrop-blur"
      >
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
          aria-label="Main navigation"
        >
   
          <a href="#home" aria-label="Aswathy A R, back to top">
            <Logo />
          </a>

         
          <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={activeId === link.id ? 'location' : undefined}
                  className={linkClass(link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

        
          <button
            type="button"
            className="relative h-10 w-10 rounded-md p-2 text-muted transition-colors hover:text-white md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[5px]">
              <motion.span
                className="block h-[2px] w-5 origin-center rounded-full bg-current"
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              />
              <motion.span
                className="block h-[2px] w-5 rounded-full bg-current"
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-[2px] w-5 origin-center rounded-full bg-current"
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              />
            </div>
          </button>
        </nav>

       
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="overflow-hidden border-t border-white/10 bg-bg md:hidden"
            >
              <ul className="flex flex-col px-6 py-4">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.07,
                      ease: 'easeOut',
                    }}
                  >
                    <a
                      href={`#${link.id}`}
                      aria-current={activeId === link.id ? 'location' : undefined}
                      className={`block py-2.5 text-base ${linkClass(link.id)}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  )
}

export default Navbar