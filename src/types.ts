/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Company {
  id: string;
  name: string;
  category: 'Software' | 'Retail' | 'Finance' | 'Healthcare' | 'Energy' | 'Logistics' | string;
  logoColor: string; // Tailwind bg color class for visual placeholder
  description: string;
  hrEmail: string;
  websiteUrl: string;
  location: string;
  size: string;
  socials: {
    linkedin: string;
    twitter: string;
    instagram: string;
  };
}

export interface ApplicationTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
}
