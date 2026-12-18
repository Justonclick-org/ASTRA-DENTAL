/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { FaSearch, FaTimes, FaArrowRight } from 'react-icons/fa'
import { searchSite, popularSearches } from '../data/searchIndex'
import { siteConfig } from '../constants/siteConfig'

function Highlight({ text, query }) {
  const words = query.trim().split(/\s+/).filter(Boolean)
  if (!words.length) return text
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = String(text).split(new RegExp(`(${escaped.join('|')})`, 'gi'))
  return parts.map((part, i) =>
    i % 2 === 1 ? <mark key={i}>{part}</mark> : part
  )
}

function snippet(text, max = 120) {
  if (!text) return ''
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text
}

function SearchModal({ onClose }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => searchSite(query), [query])

  useEffect(() => {
    inputRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prevOverflow }
  }, [])

  useEffect(() => { setActive(0) }, [query])

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (result) => {
    if (!result) return
    onClose()
    navigate(result.path)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      go(results[active])
    }
  }

  return createPortal(
    <div className="search-overlay" onMouseDown={onClose} role="presentation">
      <div
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search the website"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="search-input-row">
          <FaSearch className="search-input-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder="Search treatments, doctors, prices, FAQs…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-controls="search-results"
            aria-activedescendant={results.length ? `search-result-${active}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <button type="button" className="search-close" onClick={onClose} aria-label="Close search">
            <FaTimes />
          </button>
        </div>

        <div className="search-body" ref={listRef}>
          {!query.trim() && (
            <div className="search-empty">
              <p className="search-hint">Popular searches</p>
              <div className="search-chips">
                {popularSearches.map((term) => (
                  <button key={term} type="button" className="search-chip" onClick={() => setQuery(term)}>
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <div className="search-empty">
              <p>No results for “{query}”.</p>
              <p className="search-hint">
                Try another word, or call us at <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>.
              </p>
            </div>
          )}

          {results.length > 0 && (
            <ul id="search-results" className="search-results" role="listbox">
              {results.map((r, i) => (
                <li
                  key={`${r.type}-${r.title}-${r.path}`}
                  id={`search-result-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={i === active}
                  className={`search-result${i === active ? ' is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                >
                  <span className="search-result-type">{r.type}</span>
                  <span className="search-result-main">
                    <span className="search-result-title">
                      <Highlight text={r.title} query={query} />
                    </span>
                    {r.text && (
                      <span className="search-result-text">{snippet(r.text)}</span>
                    )}
                  </span>
                  <FaArrowRight className="search-result-arrow" aria-hidden="true" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="search-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span>
          <span><kbd>Enter</kbd> to open</span>
          <span><kbd>Esc</kbd> to close</span>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default SearchModal
