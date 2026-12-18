/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 */

import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaChevronDown, FaSearch } from 'react-icons/fa'
import { useBooking } from '../context/BookingContext'
import { problemsWeSolve } from '../data/homeData'
import astraLogo from '../assets/logo-horizontal.png'

const SearchModal = lazy(() => import('./SearchModal'))

const navItems = [
  { label: 'Home',         path: '/' },
  { label: 'Problems We Solve', dropdown: problemsWeSolve },
  { label: 'About',        path: '/about' },
  { label: 'Our Team',     path: '/our-team' },
  { label: 'Treatments',   path: '/treatments' },
  { label: 'Gallery',      path: '/gallery' },
  // Hidden as of now — re-enable by uncommenting (kept, not removed)
  // { label: 'Videos',       path: '/video-library' },
  // { label: 'Testimonials', path: '/testimonials' },
  // { label: 'Blog',         path: '/blog' },
  { label: 'Contact',      path: '/contact' },
]

function Navbar() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { openBooking } = useBooking()

  // Open search with Ctrl+K / Cmd+K, or "/" when not typing in a field
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setIsOpen(false)
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the mobile menu is open: stop the page behind it scrolling and hide
  // the floating WhatsApp / Call / Book buttons that would cover the menu.
  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen)
    return () => document.body.classList.remove('menu-open')
  }, [isOpen])

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setIsOpen(false)
    setMobileDropdownOpen(false)
  }, [pathname])

  const handleBook = () => {
    setIsOpen(false)
    openBooking()
  }

  const solidHeader = scrolled || pathname !== '/'

  return (
    <header className={`site-header${solidHeader ? ' sticky' : ''}`}>
      <div className="emergency-bar">Emergency Consultation: +91 91377 52536</div>
      <div className="container nav-wrap">
        <Link to="/" className="logo">
          <img src={astraLogo} alt="Astra Dental" className="logo-image" />
        </Link>

        <nav className={`nav-links ${isOpen ? 'open' : ''}`} aria-label="Main">
          {navItems.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className={`nav-dropdown${mobileDropdownOpen ? ' nav-dropdown--open' : ''}`}
              >
                <button
                  type="button"
                  className="nav-dropdown-toggle"
                  onClick={() => setMobileDropdownOpen((prev) => !prev)}
                  aria-expanded={mobileDropdownOpen}
                >
                  {item.label} <FaChevronDown className="nav-dropdown-chevron" />
                </button>
                <div className="nav-dropdown-menu">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.problem}
                      to={sub.link}
                      onClick={() => { setIsOpen(false); setMobileDropdownOpen(false) }}
                    >
                      {sub.problem}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={item.path} to={item.path} onClick={() => setIsOpen(false)}>
                {item.label}
              </NavLink>
            )
          )}
          <button type="button" className="btn btn-primary nav-book-btn" onClick={handleBook}>
            Book Appointment
          </button>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="search-btn"
            onClick={() => { setIsOpen(false); setSearchOpen(true) }}
            aria-label="Search the website"
            title="Search (Ctrl+K)"
          >
            <FaSearch />
          </button>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </header>
  )
}

export default Navbar
