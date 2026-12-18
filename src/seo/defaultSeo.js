/**
 * Astra Dental Clinic Website
 * Author: Justonclik Team
 * Copyright (c) Justonclik 2026
 * All Rights Reserved
 * Contact: justonclick@2026
 */

import { siteConfig } from '../constants/siteConfig'
import { pageMeta } from './pageMeta'

export const defaultSeo = {
  title: pageMeta['/'].title,
  description: pageMeta['/'].description,
  image: `${siteConfig.canonicalBaseUrl}/og-image.jpg`,
  type: 'website',
  keywords: pageMeta['/'].keywords,
}
