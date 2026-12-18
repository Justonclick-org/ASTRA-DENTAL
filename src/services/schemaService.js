/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 */

import { siteConfig } from '../constants/siteConfig.js'

export function buildLocalBusinessSchema() {
  const base = siteConfig.canonicalBaseUrl
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${base}/#dentist`,
    name: siteConfig.brandName,
    alternateName: siteConfig.shortName,
    description:
      'Dental clinic in Chembur, Mumbai led by Dr. Amit Pawar (MDS, Periodontology & Implantology). Dental implants, root canal, braces, clear aligners, teeth whitening, smile makeover and pediatric dentistry.',
    url: `${base}/`,
    image: `${base}/og-image.jpg`,
    logo: `${base}${siteConfig.logo}`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bldg. No. 123, Chembur Mayur CHSL, Dakshata Housing Society, Chembur West, Tilak Nagar, Kurla',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400089',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.0611,
      longitude: 72.8997,
    },
    hasMap: siteConfig.mapLink,
    areaServed: ['Chembur', 'Tilak Nagar', 'Kurla', 'Ghatkopar', 'Mumbai'].map((name) => ({
      '@type': 'Place',
      name,
    })),
    employee: [
      {
        '@type': 'Person',
        name: 'Dr. Amit Rajabhau Pawar',
        jobTitle: 'Founder & Principal Dentist — Periodontist & Implantologist',
        description: 'BDS (GDC Mumbai), MDS in Periodontology & Implantology (SDC, Chennai). World Record Holder.',
      },
      {
        '@type': 'Person',
        name: 'Dr. Manjiri Bhate',
        jobTitle: 'Specialist Orthodontist',
        description: 'BDS (GDC Mumbai), MDS Orthodontics (SDC, Chennai).',
      },
    ],
    medicalSpecialty: 'https://schema.org/Dentistry',
    availableService: [
      'Dental Implants',
      'Root Canal Treatment',
      'Braces and Clear Aligners',
      'Teeth Whitening',
      'Smile Makeover and Veneers',
      'Pediatric Dentistry',
      'Cosmetic Dentistry',
      'Gum Treatment and Perio-plastic Surgery',
      'Laser Dentistry',
    ].map((name) => ({ '@type': 'MedicalProcedure', name })),
    // Must match the Google Business Profile: open all 7 days, 10 AM – 10 PM.
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '22:00',
      },
    ],
    sameAs: [
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.youtube,
    ],
  }
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `${siteConfig.canonicalBaseUrl}${item.path}`,
    })),
  }
}

export function buildArticleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
      worksFor: {
        '@type': 'MedicalOrganization',
        name: siteConfig.brandName,
        url: siteConfig.canonicalBaseUrl,
      },
    },
    publisher: {
      '@type': 'MedicalOrganization',
      name: siteConfig.brandName,
      url: siteConfig.canonicalBaseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.canonicalBaseUrl}${siteConfig.logo}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.canonicalBaseUrl}/blog/${post.slug}`,
    },
    about: {
      '@type': 'MedicalCondition',
      name: post.category,
    },
  }
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
