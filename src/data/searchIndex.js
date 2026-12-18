/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 *
 * Site-wide search index. Built from the same data files the pages render,
 * so search results stay in sync when content changes.
 */

import { treatments } from './treatmentData'
import { faqs } from './faqData'
import { homeFaqs, problemsWeSolve, whyChooseData } from './homeData'
import { implantFaqs, implantSolutions } from './implantData'
import { orthoFaqs, orthoTreatmentTypes } from './orthoData'
import { rcFaqs, rcSigns, rcWhyChoose } from './rootCanalData'
import { doctors } from './doctorData'
import { pricingItems } from './pricingData'
import { clinicStory, mission, vision } from './aboutData'
import { siteConfig } from '../constants/siteConfig'

const pages = [
  { title: 'Home', path: '/', text: 'Astra Dental Clinic Chembur smile design veneers implants teeth whitening cosmetic dentistry', keywords: 'home main dentist near me' },
  { title: 'About Us', path: '/about', text: `${clinicStory} ${mission} ${vision}`, keywords: 'about clinic story mission vision values' },
  { title: 'Our Team', path: '/our-team', text: 'Meet our dentists and specialists', keywords: 'team doctors dentist specialist orthodontist periodontist' },
  { title: 'All Treatments', path: '/treatments', text: 'Browse all dental treatments and services offered at Astra Dental', keywords: 'services treatments procedures' },
  { title: 'Smile Gallery', path: '/gallery', text: 'Before and after photos of real patient smile transformations', keywords: 'gallery photos before after results cases images' },
  { title: 'Pricing', path: '/pricing', text: 'Transparent dental treatment pricing and cost estimates', keywords: 'price cost fees charges rate emi payment how much' },
  { title: 'FAQs', path: '/faqs', text: 'Frequently asked questions about dental treatments', keywords: 'faq questions help answers' },
  { title: 'Contact Us', path: '/contact', text: `${siteConfig.address} ${siteConfig.phone} ${siteConfig.email} ${siteConfig.operatingHours.join(' ')}`, keywords: 'contact address location map phone call email timings hours directions whatsapp' },
  { title: 'Book Appointment', path: '/book-appointment', text: 'Schedule your dental consultation online', keywords: 'book appointment schedule consultation visit slot' },
  { title: 'Smile Makeover in Chembur', path: '/smile-makeover-chembur', text: 'Smile design veneers whitening and cosmetic smile makeover', keywords: 'smile makeover veneers smile design yellow broken teeth' },
  { title: 'Dental Implants', path: '/dental-implants', text: 'Single tooth, full mouth and zygomatic dental implants in Chembur', keywords: 'implant missing tooth teeth replacement zygomatic straumann nobel osstem dentium' },
  { title: 'Root Canal Treatment', path: '/root-canal-treatment', text: 'Painless microscopic root canal treatment', keywords: 'rct root canal tooth pain toothache infection endodontic' },
  { title: 'Braces & Aligners', path: '/braces-aligners', text: 'Clear aligners, ceramic braces, self-ligating and metal braces', keywords: 'braces aligners invisalign orthodontics crooked gaps teeth straightening' },
  { title: 'Privacy Policy', path: '/privacy-policy', text: 'How we handle patient data', keywords: 'privacy data policy' },
  { title: 'Terms & Conditions', path: '/terms-conditions', text: 'Website terms of use', keywords: 'terms conditions' },
  { title: 'Medical Disclaimer', path: '/medical-disclaimer', text: 'Medical information disclaimer', keywords: 'disclaimer medical' },
  { title: 'Cookie Policy', path: '/cookie-policy', text: 'How we use cookies', keywords: 'cookies' },
]

// Treatments with a dedicated landing page use that page instead of the generic one.
const treatmentPath = (slug) => `/${slug}`

const isFaq = (item) => item && typeof item === 'object' && item.question

const faqEntries = (list, path, source) =>
  list.filter(isFaq).map((f) => ({
    type: 'FAQ',
    title: f.question,
    text: f.answer,
    path,
    source,
  }))

export const searchIndex = [
  ...pages.map((p) => ({ type: 'Page', ...p })),

  ...treatments.map((t) => ({
    type: 'Treatment',
    title: t.title,
    text: `${t.shortDescription} ${t.whatIs ?? ''}`,
    keywords: `${(t.benefits ?? []).join(' ')} ${t.whoNeedsIt ?? ''}`,
    path: treatmentPath(t.slug),
  })),
  ...treatments.flatMap((t) => faqEntries(t.faqs ?? [], treatmentPath(t.slug), t.title)),

  ...problemsWeSolve.map((p) => ({
    type: 'Problem',
    title: p.problem.replace('’', "'"),
    text: 'Find the right treatment for your concern',
    path: p.link,
  })),

  ...doctors.map((d) => ({
    type: 'Doctor',
    title: d.name,
    text: `${d.qualification} · ${d.specialization}`,
    keywords: `${d.bio} ${d.memberships.join(' ')}`,
    path: '/our-team',
  })),

  ...pricingItems.map((p) => ({
    type: 'Pricing',
    title: `${p.service} — ${p.price}`,
    text: `Cost of ${p.service.toLowerCase()} at Astra Dental`,
    keywords: 'price cost fees charges how much',
    path: '/pricing',
  })),

  ...(implantSolutions ?? []).filter((s) => s?.title).map((s) => ({
    type: 'Treatment',
    title: s.title,
    text: s.desc ?? '',
    keywords: 'implant',
    path: '/dental-implants',
  })),
  ...orthoTreatmentTypes.map((o) => ({
    type: 'Treatment',
    title: o.title,
    text: o.desc,
    keywords: `${o.benefits.join(' ')} ${o.idealFor.join(' ')} orthodontics`,
    path: '/braces-aligners',
  })),
  ...rcWhyChoose.map((r) => ({
    type: 'Root Canal',
    title: r.title,
    text: r.desc,
    path: '/root-canal-treatment',
  })),
  {
    type: 'Root Canal',
    title: 'Signs you may need a root canal',
    text: rcSigns.filter((s) => typeof s === 'string').join(', '),
    path: '/root-canal-treatment',
  },
  ...whyChooseData.map((w) => ({
    type: 'Why Astra',
    title: w.title,
    text: w.desc,
    path: '/',
  })),

  ...faqEntries(faqs, '/faqs', 'FAQs'),
  ...faqEntries(homeFaqs, '/', 'Home'),
  ...faqEntries(implantFaqs, '/dental-implants', 'Dental Implants'),
  ...faqEntries(orthoFaqs, '/braces-aligners', 'Braces & Aligners'),
  ...faqEntries(rcFaqs, '/root-canal-treatment', 'Root Canal'),
]

const normalize = (s) =>
  String(s ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const prepared = searchIndex.map((item) => ({
  item,
  title: normalize(item.title),
  body: normalize(`${item.text ?? ''} ${item.keywords ?? ''} ${item.source ?? ''}`),
}))

const TYPE_BOOST = { Page: 6, Treatment: 5, Problem: 3, Doctor: 3, Pricing: -4 }

/**
 * Rank index entries for a query. Every word must appear somewhere
 * (prefix match allowed, so "impl" finds "implants").
 */
export function searchSite(query, limit = 12) {
  const q = normalize(query)
  if (!q) return []
  const words = q.split(' ').filter(Boolean)

  const results = []
  for (const entry of prepared) {
    let score = 0
    let matchedAll = true

    for (const w of words) {
      const re = new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)
      const inTitle = re.test(entry.title)
      const inBody = !inTitle && re.test(entry.body)
      if (inTitle) score += 10
      else if (inBody) score += 3
      else { matchedAll = false; break }
    }
    if (!matchedAll) continue

    if (entry.title === q) score += 30
    else if (entry.title.startsWith(q)) score += 15
    else if (entry.title.includes(q)) score += 8

    score += TYPE_BOOST[entry.item.type] ?? 0
    results.push({ ...entry.item, score })
  }

  // Drop exact duplicates (same title + destination)
  const seen = new Set()
  return results
    .sort((a, b) => b.score - a.score)
    .filter((r) => {
      const key = `${r.title}|${r.path}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .slice(0, limit)
}

export const popularSearches = ['Dental implants', 'Root canal', 'Braces', 'Teeth whitening', 'Price', 'Timings']
