/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 *
 * SINGLE SOURCE OF TRUTH for every page's SEO title, description and keywords.
 *
 * Used in two places:
 *   1. SEOComponent (in the browser) — looks up the page by its path.
 *   2. scripts/prerender-seo.mjs (at build time) — writes a real HTML file per
 *      page with these tags baked in, and generates sitemap.xml.
 *
 * Keep this file free of image/asset imports so Node can load it directly.
 *
 * Guidelines:
 *   - title: ~50–60 characters, main keyword first, brand last.
 *   - description: ~140–160 characters, include location + a call to action.
 *   - keywords: Google ignores the meta keywords tag; they are kept for other
 *     engines and as a record of what each page targets. One main topic per page.
 *   - sitemap: false → page is left out of sitemap.xml.
 *   - canonical: set only when another URL is the preferred version.
 */

export const pageMeta = {
  '/': {
    title: 'Best Dentist in Chembur, Mumbai | Astra Dental Clinic',
    description:
      'Astra Dental Clinic, Chembur — Dr. Amit Pawar (MDS), World Record Holder. Dental implants, root canal, braces, aligners, whitening & smile design. Book today.',
    keywords:
      'dentist in Chembur, best dentist in Chembur, dental clinic in Chembur, dental clinic Chembur Mumbai, dentist near me Chembur, dentist Tilak Nagar, dentist Kurla, Astra Dental Clinic, Dr Amit Pawar',
    priority: '1.0',
    changefreq: 'weekly',
  },
  '/about': {
    title: 'About Astra Dental Clinic, Chembur | Dr. Amit Pawar',
    description:
      'Astra Dental Clinic, Chembur — founded by Dr. Amit Pawar, MDS Periodontist & Implantologist and World Record Holder. Ethical, advanced, patient-first care.',
    keywords:
      'about Astra Dental Clinic, Dr Amit Pawar, MDS dentist Chembur, periodontist Chembur, dental clinic Chembur Mumbai',
    priority: '0.7',
  },
  '/our-team': {
    title: 'Our Dentists | Dr. Amit Pawar & Team | Astra Dental',
    description:
      'Meet our Chembur specialists: Dr. Amit Pawar (Periodontist & Implantologist) and Dr. Manjiri Bhate (Orthodontist). Experienced, gentle dental care.',
    keywords:
      'Dr Amit Pawar, Dr Manjiri Bhate orthodontist, periodontist Chembur, implantologist Chembur, orthodontist Chembur, dentists in Chembur',
    priority: '0.7',
  },
  '/treatments': {
    title: 'Dental Treatments in Chembur, Mumbai | Astra Dental Clinic',
    description:
      'Dental treatments at Astra Dental, Chembur: implants, root canal, braces & clear aligners, teeth whitening, smile makeover, kids and cosmetic dentistry.',
    keywords:
      'dental treatments Chembur, dental services Chembur, dental implants Chembur, root canal Chembur, braces Chembur, teeth whitening Chembur, cosmetic dentist Chembur',
    priority: '0.9',
  },
  '/dental-implants': {
    title: 'Dental Implants in Chembur | Full Mouth & Zygomatic',
    description:
      'Missing teeth? 3D-guided dental implants in Chembur by Dr. Amit Pawar, MDS — single tooth, All-on-4 full mouth and zygomatic implants. Book a consultation.',
    keywords:
      'dental implants in Chembur, dental implant cost Chembur, tooth implant Mumbai, All-on-4 implants Mumbai, full mouth implants Chembur, zygomatic implants Mumbai, implant dentist Tilak Nagar, missing tooth replacement',
    priority: '0.9',
  },
  '/root-canal-treatment': {
    title: 'Painless Root Canal Treatment in Chembur | Astra Dental',
    description:
      'Painless microscopic root canal treatment in Chembur. Single-sitting RCT, re-treatment and same-day emergency slots for tooth pain. Call Astra Dental today.',
    keywords:
      'root canal treatment in Chembur, painless root canal Chembur, single sitting root canal Mumbai, RCT cost Chembur, tooth pain treatment Chembur, emergency dentist Chembur, root canal specialist Mumbai',
    priority: '0.9',
  },
  '/braces-aligners': {
    title: 'Braces & Clear Aligners in Chembur | Astra Dental',
    description:
      'Straighten crooked teeth and close gaps with clear aligners or braces in Chembur. Specialist orthodontist Dr. Manjiri Bhate, 3D smile preview and EMI options.',
    keywords:
      'braces in Chembur, clear aligners Chembur, invisible aligners Mumbai, orthodontist in Chembur, ceramic braces Chembur, teeth straightening Mumbai, braces cost Chembur, crooked teeth treatment',
    priority: '0.9',
  },
  '/teeth-whitening': {
    title: 'Teeth Whitening in Chembur | Astra Dental Clinic',
    description:
      'Safe, dentist-supervised teeth whitening in Chembur. Remove yellow and stained teeth for a brighter smile in a single visit at Astra Dental Clinic. Book now.',
    keywords:
      'teeth whitening in Chembur, teeth whitening cost Mumbai, yellow teeth treatment Chembur, teeth cleaning Chembur, stained teeth treatment',
    priority: '0.8',
  },
  '/smile-makeover': {
    title: 'Smile Makeover Treatment | Astra Dental Clinic, Chembur',
    description:
      'Comprehensive smile makeover planning at Astra Dental, Chembur — veneers, whitening, gum contouring and crowns combined for a balanced, confident smile.',
    keywords: 'smile makeover Chembur, smile makeover Mumbai',
    // Same topic as /smile-makeover-chembur, which is the stronger page.
    // Point Google to it so the two don't compete in search results.
    canonical: '/smile-makeover-chembur',
    sitemap: false,
  },
  '/smile-makeover-chembur': {
    title: 'Smile Makeover & Veneers in Chembur | Astra Dental',
    description:
      'Smile design and smile makeover in Chembur by Dr. Amit Pawar. Veneers, gummy smile, gaps, chipped and crooked teeth corrected. Book your smile analysis today.',
    keywords:
      'smile makeover Chembur, smile design Mumbai, dental veneers Chembur, veneers cost Mumbai, gummy smile treatment Mumbai, cosmetic dentist Chembur',
    priority: '0.9',
  },
  '/pediatric-dentistry': {
    title: 'Kids Dentist in Chembur | Pediatric Dentistry | Astra Dental',
    description:
      'Gentle, child-friendly dental care in Chembur — check-ups, fillings, fluoride, sealants and growth monitoring for kids at Astra Dental Clinic.',
    keywords:
      'pediatric dentist Chembur, kids dentist Chembur, child dentist Mumbai, children dental clinic Chembur, baby teeth treatment',
    priority: '0.8',
  },
  '/gum-treatment': {
    title: 'Gum Treatment in Chembur | Gum Specialist | Astra Dental',
    description:
      'Bleeding, swollen or receding gums? Gum treatment in Chembur by MDS Periodontist Dr. Amit Pawar — deep cleaning, laser gum therapy and gum grafting.',
    keywords:
      'gum treatment Chembur, gum specialist Chembur, periodontist Chembur, laser gum treatment Mumbai, bleeding gums treatment, receding gums treatment Mumbai, gum surgery Chembur, gum grafting Mumbai, pyorrhea treatment Chembur',
    priority: '0.9',
  },
  '/cosmetic-dentistry': {
    title: 'Cosmetic Dentist in Chembur | Astra Dental Clinic',
    description:
      'Cosmetic dentistry in Chembur — veneers, bonding, whitening, gum contouring and tooth-coloured fillings to refine your smile. Consult Dr. Amit Pawar.',
    keywords:
      'cosmetic dentist Chembur, cosmetic dentistry Mumbai, dental bonding Chembur, tooth coloured fillings, gum contouring Mumbai, aesthetic dentist Chembur',
    priority: '0.8',
  },
  '/gallery': {
    title: 'Before & After Smile Gallery | Astra Dental Clinic, Chembur',
    description:
      'See real before-and-after results from Astra Dental, Chembur — smile makeovers, implants, whitening, gap closure and orthodontic cases by our specialists.',
    keywords:
      'dental before after Chembur, smile makeover results, dental implant before after, teeth whitening before after, Astra Dental gallery',
    priority: '0.7',
  },
  '/pricing': {
    title: 'Dental Treatment Cost in Chembur | Price List | Astra Dental',
    description:
      'Transparent dental prices in Chembur: consultation, cleaning, root canal, crowns, braces, aligners and implants. EMI options available. See the price list.',
    keywords:
      'dental treatment cost Chembur, dental implant cost Chembur, root canal cost Mumbai, braces cost Chembur, aligners price Mumbai, dentist fees Chembur',
    priority: '0.8',
  },
  '/faqs': {
    title: 'Dental FAQs: Implants, Root Canal, Braces | Astra Dental',
    description:
      'Answers to common dental questions about implants, root canal, braces, aligners, whitening, kids dentistry and dental emergencies from Astra Dental, Chembur.',
    keywords:
      'dental FAQ, root canal questions, dental implant questions, braces questions, dentist Chembur FAQ',
    priority: '0.6',
  },
  '/contact': {
    title: 'Contact Astra Dental Clinic, Chembur | Address & Timings',
    description:
      'Visit Astra Dental Clinic at Chembur Mayur CHSL, Tilak Nagar, Mumbai 400089. Open 7 days, 10 AM–10 PM. Call or WhatsApp +91 91377 52536 for appointments.',
    keywords:
      'Astra Dental Clinic address, dentist near Tilak Nagar, dentist near Kurla, dental clinic Chembur West, emergency dentist Chembur',
    priority: '0.8',
  },
  '/book-appointment': {
    title: 'Book a Dental Appointment in Chembur | Astra Dental Clinic',
    description:
      'Book your dental appointment at Astra Dental Clinic, Chembur online, by phone or WhatsApp on +91 91377 52536. Same-day slots for dental emergencies.',
    keywords:
      'book dentist appointment Chembur, dental appointment Mumbai, dental consultation Chembur, emergency dental appointment',
    priority: '0.7',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Astra Dental Clinic',
    description:
      'How Astra Dental Clinic handles website enquiries, appointment requests, personal information and patient communications.',
    priority: '0.2',
    changefreq: 'yearly',
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | Astra Dental Clinic',
    description:
      'Terms for using the Astra Dental Clinic website, requesting appointments and accessing general dental information.',
    priority: '0.2',
    changefreq: 'yearly',
  },
  '/medical-disclaimer': {
    title: 'Medical Disclaimer | Astra Dental Clinic',
    description:
      'Dental information on the Astra Dental Clinic website is general guidance and not a substitute for an in-person clinical examination.',
    priority: '0.2',
    changefreq: 'yearly',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Astra Dental Clinic',
    description:
      'How cookies and similar technologies are used on the Astra Dental Clinic website and how your browser settings affect them.',
    priority: '0.2',
    changefreq: 'yearly',
  },
}
