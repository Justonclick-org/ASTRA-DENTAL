/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 */

import { motion } from 'framer-motion'
import { fadeUp } from '../animations/motionVariants'

/**
 * accentTitle — italic gold phrase appended after title
 * e.g. title="Patient-First" accentTitle="Clinical Excellence"
 * renders: Patient-First <em>Clinical Excellence</em>
 * as — heading tag (default h2); use "h1" on pages without a PageBanner/Hero
 */
function SectionTitle({ eyebrow, title, accentTitle, description, as: Heading = 'h2' }) {
  return (
    <motion.div
      className="section-title"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>
        {title}
        {accentTitle && <> <em>{accentTitle}</em></>}
      </Heading>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  )
}

export default SectionTitle
