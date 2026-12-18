/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 */

import gapBefore from '../assets/images/case-gaps-uneven-before.jpg'
import gapAfter from '../assets/images/case-gaps-uneven-after.jpg'
import stainedBefore from '../assets/images/case-stained2-before.jpg'
import stainedAfter from '../assets/images/case-stained2-after.jpg'
import missingBefore from '../assets/images/case-missing2-before.jpg'
import missingAfter from '../assets/images/case-missing2-after.jpg'
import { siteConfig } from '../constants/siteConfig'

export const heroData = {
  title: 'Design The Smile',
  titleAccent: "You've Always Wanted",
  subtitle:
    'Advanced Smile Design, Veneers, Dental Implants, Teeth Whitening & Cosmetic Dentistry in Chembur, Mumbai.',
  badges: ['Smile Design Expert', 'World Record Holder', 'Chembur, Mumbai'],
  stats: [
    { label: 'Happy Patients', value: '5000+' },
    { label: 'Years Experience', value: '5+' },
    { label: 'Satisfaction Rate', value: '98%' },
    { label: 'On Google', value: '★★★★★', link: siteConfig.googleReviewsUrl },
  ],
}

export const problemsWeSolve = [
  { problem: 'I don’t like my smile', link: '/smile-makeover-chembur' },
  { problem: 'I have a missing tooth', link: '/dental-implants' },
  { problem: 'My teeth are yellow', link: '/smile-makeover-chembur' },
  { problem: 'I have tooth pain', link: '/root-canal-treatment' },
  { problem: 'My gums bleed', link: '/gum-treatment' },
  { problem: 'I have broken teeth', link: '/smile-makeover-chembur' },
  { problem: 'I have gaps between teeth', link: '/braces-aligners' },
  { problem: 'My teeth are crooked', link: '/braces-aligners' },
]

export const whyChooseIntro =
  'At Astra Dental, we combine advanced technology, expertise, and personalized care to create beautiful, healthy, and confident smiles. Led by Dr. Amit Pawar, Smile Design Expert and World Record Holder, we focus on delivering world-class dental care with precision and passion.'

export const whyChooseData = [
  {
    icon: '💎',
    title: 'Smile Design Expertise',
    desc: 'Customized smile designs that enhance facial aesthetics and confidence.',
  },
  {
    icon: '🏆',
    title: 'World Record Holder',
    desc: 'World Record for performing the highest number of gum (periodontal) surgeries.',
  },
  {
    icon: '🦷',
    title: 'Advanced Digital Dentistry',
    desc: 'State-of-the-art technology for accurate diagnosis and painless treatments.',
  },
  {
    icon: '✨',
    title: 'Personalized Smile Planning',
    desc: 'Every smile is unique. We design treatment plans tailored just for you.',
  },
]

export const smileConditions = [
  'Gummy Smile',
  'Crooked Teeth',
  'Gaps Between Teeth',
  'Small Teeth',
  'Broken Teeth',
  'Dark Teeth',
  'Uneven Teeth',
  'Worn Teeth',
]

export const treatmentFeatures = [
  {
    problem: 'Missing Teeth?',
    solution: 'Restore Your Smile Permanently',
    desc: 'Whether you have a single missing tooth or require full mouth rehabilitation, dental implants provide a strong and natural-looking solution. Dental implants look, feel, and function like natural teeth while helping preserve jawbone health.',
    theme: 'blue',
    bullets: [
      'Dental Implants', 'Full Mouth Rehabilitation',
      'Missing Tooth Replacement', 'Single Implant',
      'Permanent Tooth Replacement', 'Multiple Teeth Replacement',
    ],
    link: '/dental-implants',
    cta: 'Learn About Dental Implants',
  },
  {
    problem: 'Yellow Teeth?',
    solution: 'Brighten Your Smile',
    desc: 'Tea, coffee, smoking, and everyday habits can gradually stain teeth. Professional teeth cleaning and whitening treatments help remove stains and restore a brighter, healthier-looking smile. Customized whitening options are available depending on the level of discoloration and patient goals.',
    theme: 'green',
    bullets: [
      'Teeth Whitening', 'Teeth Polishing',
      'Professional Whitening', 'Yellow Teeth Treatment',
      'Dental Cleaning', 'Stain Removal',
    ],
    link: '/teeth-whitening',
    cta: 'Explore Whitening Solutions',
  },
  {
    problem: 'Tooth Pain?',
    solution: 'Save Your Natural Tooth',
    desc: 'Persistent tooth pain, sensitivity, deep decay, and dental infections should never be ignored. Modern Root Canal Treatment can remove infection and preserve your natural tooth instead of extracting it. Early treatment helps relieve pain and maintain long-term oral health.',
    theme: 'red',
    bullets: [
      'Root Canal Treatment', 'Dental Infection',
      'RCT Specialist', 'Endodontic Treatment',
      'Tooth Pain Treatment', 'Sensitive Teeth Treatment',
    ],
    link: '/root-canal-treatment',
    cta: 'Learn About Root Canal Treatment',
  },
]

export const beforeAfterCases = [
  { problem: 'Gaps & Uneven Teeth',    treatment: 'Smile Design & Veneers', result: 'Perfectly Aligned & Natural Smile', before: gapBefore, after: gapAfter },
  { problem: 'Stained & Yellow Teeth', treatment: 'Whitening & Veneers',    result: 'Bright & Confident Smile',          before: stainedBefore, after: stainedAfter },
  { problem: 'Missing Tooth',          treatment: 'Dental Implants',        result: 'Strong & Natural Replacement',      before: missingBefore, after: missingAfter },
]

export const aboutDoctorPoints = [
  'Smile Design Expert',
  'World record holder - maximum gum plastic (Periodontal Plastic) Surgeries and microsurgeries performed.',
  'Specialist in Advanced Cosmetic Dentistry & Smile Makeovers',
  'Thousands of Successful Smile Transformations',
  'Passionate About Precision, Aesthetics & Patient Comfort',
]

export const treatmentJourneyData = [
  {
    step: '01',
    title: 'Consultation',
    description: 'We understand your concern, history and treatment goals before any procedure begins.',
  },
  {
    step: '02',
    title: 'Diagnosis',
    description: 'Clinical examination and imaging help us identify the exact issue with clarity.',
  },
  {
    step: '03',
    title: 'Treatment Planning',
    description: 'We explain the treatment options, timelines and expectations in a simple way.',
  },
  {
    step: '04',
    title: 'Procedure',
    description: 'Care is delivered with precision, comfort and strict sterilization standards.',
  },
  {
    step: '05',
    title: 'Follow-Up',
    description: 'We review healing, results and long-term maintenance for lasting outcomes.',
  },
]

export const homeFaqs = [
  {
    question: 'Does root canal treatment hurt?',
    answer:
      'Modern anesthesia and rotary techniques make treatment comfortable, and most patients report relief from pain after the procedure.',
  },
  {
    question: 'How long do dental implants last?',
    answer:
      'With proper oral hygiene and regular checkups, implants can last for decades and often serve as a lifelong tooth replacement solution.',
  },
  {
    question: 'Are clear aligners better than braces?',
    answer:
      'Both are effective. Aligners are more discreet, while braces are often preferred for complex tooth movement.',
  },
  {
    question: 'How often should I visit a dentist?',
    answer:
      'A preventive visit every 6 months is recommended to detect concerns early and maintain healthy teeth and gums.',
  },
  {
    question: 'Do you treat children?',
    answer:
      'Yes, our pediatric team provides gentle, preventive and restorative care tailored for children of all age groups.',
  },
  {
    question: 'Can I get same-day emergency care?',
    answer:
      'Yes, Astra Dental Clinic provides priority emergency consultations for pain, swelling, broken teeth and trauma.',
  },
]
