/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Company, ApplicationTemplate } from './types';

const starterCompanies: Company[] = [
  {
    id: 'comp-1',
    name: 'Vivid Tech',
    category: 'Software',
    logoColor: 'from-blue-600 to-indigo-600',
    description: 'Developing high-performance cloud tools and enterprise AI integrations to streamline developer operations and modern micro-frontends.',
    hrEmail: 'careers@vividtech.example.com',
    websiteUrl: 'https://vividtech.example.com',
    location: 'San Francisco, CA',
    size: '150-250 employees',
    socials: {
      linkedin: 'https://linkedin.com/company/vividtech-example',
      twitter: 'https://x.com/vividtech_example',
      instagram: 'https://instagram.com/vividtech.example',
    },
  },
  {
    id: 'comp-2',
    name: 'Apex Finance',
    category: 'Finance',
    logoColor: 'from-emerald-600 to-teal-600',
    description: 'Engineering secure, low-latency fintech infrastructure and next-generation algorithmic wealth management tools for institutional trading.',
    hrEmail: 'talent@apexfinance.example.com',
    websiteUrl: 'https://apexfinance.example.com',
    location: 'New York, NY',
    size: '500+ employees',
    socials: {
      linkedin: 'https://linkedin.com/company/apexfinance-example',
      twitter: 'https://x.com/apexfin_example',
      instagram: 'https://instagram.com/apexfinance.example',
    },
  },
  {
    id: 'comp-3',
    name: 'GreenPulse',
    category: 'Energy',
    logoColor: 'from-emerald-500 to-green-600',
    description: 'Pioneering clean energy optimization platforms and decentralized solar distribution microgrids to accelerate urban carbon neutrality.',
    hrEmail: 'joinus@greenpulse.example.com',
    websiteUrl: 'https://greenpulse.example.com',
    location: 'Austin, TX',
    size: '50-100 employees',
    socials: {
      linkedin: 'https://linkedin.com/company/greenpulse-example',
      twitter: 'https://x.com/greenpulse_eco',
      instagram: 'https://instagram.com/greenpulse.example',
    },
  },
  {
    id: 'comp-4',
    name: 'SwiftRetail',
    category: 'Retail',
    logoColor: 'from-amber-500 to-orange-600',
    description: 'Powering automated local hyper-fulfillment operations and direct-to-consumer digital marketplace architectures with machine learning.',
    hrEmail: 'recruiting@swiftretail.example.com',
    websiteUrl: 'https://swiftretail.example.com',
    location: 'Seattle, WA',
    size: '1000+ employees',
    socials: {
      linkedin: 'https://linkedin.com/company/swiftretail-example',
      twitter: 'https://x.com/swift_retail',
      instagram: 'https://instagram.com/swiftretail.example',
    },
  },
  {
    id: 'comp-5',
    name: 'Harmonic Health',
    category: 'Healthcare',
    logoColor: 'from-rose-500 to-pink-600',
    description: 'Designing intuitive hospital clinical workflows and patient monitoring systems that augment diagnostics through real-time telemetry.',
    hrEmail: 'careers@harmonichealth.example.com',
    websiteUrl: 'https://harmonichealth.example.com',
    location: 'Boston, MA',
    size: '100-200 employees',
    socials: {
      linkedin: 'https://linkedin.com/company/harmonichealth-example',
      twitter: 'https://x.com/harmonic_health',
      instagram: 'https://instagram.com/harmonichealth.example',
    },
  },
  {
    id: 'comp-6',
    name: 'BlueSky Logistics',
    category: 'Logistics',
    logoColor: 'from-cyan-500 to-blue-600',
    description: 'Optimizing container shipment routes and real-time cargo tracking networks using edge telemetry and autonomous dispatch models.',
    hrEmail: 'jobs@blueskylogistics.example.com',
    websiteUrl: 'https://blueskylogistics.example.com',
    location: 'Chicago, IL',
    size: '300-500 employees',
    socials: {
      linkedin: 'https://linkedin.com/company/blueskylogistics-example',
      twitter: 'https://x.com/bluesky_log',
      instagram: 'https://instagram.com/bluesky.logistics',
    },
  },
];

const categoryData: Record<string, { prefixes: string[], suffixes: string[], logoColors: string[], descriptions: string[] }> = {
  Software: {
    prefixes: ['Cloud', 'Pixel', 'Dev', 'Byte', 'Core', 'Apex', 'Syntax', 'Quantum', 'Helix', 'Nexus', 'Volt', 'Omni', 'Delta', 'Prisma', 'Kinetix', 'Echo', 'Vector', 'Matrix', 'Cyber', 'Nova', 'Aura', 'Bit', 'Logix', 'Meta', 'Stratus', 'Zeta', 'Sync', 'Shift', 'Edge', 'Flow'],
    suffixes: ['Tech', 'Labs', 'Systems', 'Flow', 'Grid', 'Logic', 'Soft', 'Stack', 'Link', 'Loop', 'Wave', 'Hub', 'Node', 'Pulse', 'Web', 'Core', 'Forge', 'Engine', 'Space', 'Sync', 'Metrics', 'Base', 'Scale', 'Nexus'],
    logoColors: ['from-blue-600 to-indigo-600', 'from-indigo-500 to-purple-600', 'from-sky-500 to-blue-600', 'from-purple-600 to-pink-600', 'from-blue-500 to-cyan-500'],
    descriptions: [
      'Developing high-performance cloud tools and enterprise AI integrations to streamline developer operations and modern micro-frontends.',
      'Building next-generation collaborative workspace tools and high-performance developer frameworks to accelerate engineering velocity.',
      'Pioneering decentralized cloud databases, serverless computing solutions, and advanced machine learning deployment models.',
      'Creating consumer-facing mobile solutions and responsive SaaS dashboards focused on simplifying complex task flows and data models.',
      'Developing high-performance real-time telemetry systems and collaborative automation tools for modern tech-focused engineering teams.'
    ]
  },
  Finance: {
    prefixes: ['Apex', 'Sovereign', 'Fortis', 'Trust', 'Capital', 'Wealth', 'Fin', 'Cred', 'Yield', 'Ledger', 'Coin', 'Prime', 'Equity', 'Vault', 'Asset', 'Mint', 'Nexus', 'Optima', 'Vanguard', 'Summit', 'Sterling', 'Quartz', 'Gold', 'Silver', 'Argo', 'Alpha'],
    suffixes: ['Finance', 'Capital', 'Wealth', 'Partners', 'Advisors', 'Pay', 'Cash', 'Vest', 'Fund', 'Ledger', 'Securities', 'Trust', 'Holdings', 'Ventures', 'Alpha', 'Direct', 'Flow', 'Growth', 'Vault'],
    logoColors: ['from-emerald-600 to-teal-600', 'from-teal-500 to-cyan-600', 'from-green-600 to-emerald-700', 'from-emerald-500 to-green-600', 'from-teal-600 to-emerald-500'],
    descriptions: [
      'Engineering secure, low-latency fintech infrastructure and next-generation algorithmic wealth management tools for institutional trading.',
      'Providing decentralized financial liquidity layers and multi-chain digital asset wallets with automated cryptographic auditing.',
      'Pioneering retail banking accessibility with AI-powered personalized savings plans, micro-lending platforms, and secure transaction ledgers.',
      'Optimizing commercial investment portfolios using predictive analytics, real-time risk assessment matrices, and smart hedge engines.',
      'Pioneering secure contactless payment rails and merchant settlement solutions designed for global scale and zero downtime.'
    ]
  },
  Energy: {
    prefixes: ['Green', 'Eco', 'Solar', 'Wind', 'Volt', 'Terra', 'Bio', 'Hydro', 'Fusion', 'Clean', 'Smart', 'Sun', 'Geo', 'Grid', 'Pulse', 'Aero', 'Zephyr', 'Nova', 'Sol', 'Helios', 'Kinetic', 'Spark', 'Ray', 'Power'],
    suffixes: ['Energy', 'Power', 'Pulse', 'Grid', 'Gen', 'Tech', 'Eco', 'Sol', 'Systems', 'Dynamics', 'Resources', 'Utilities', 'Storage', 'Solutions', 'Ventures', 'Turbine', 'Fusion', 'Watt', 'Volt'],
    logoColors: ['from-emerald-500 to-green-600', 'from-green-500 to-teal-600', 'from-lime-500 to-emerald-600', 'from-emerald-600 to-teal-700', 'from-green-600 to-lime-600'],
    descriptions: [
      'Pioneering clean energy optimization platforms and decentralized solar distribution microgrids to accelerate urban carbon neutrality.',
      'Manufacturing high-capacity solid-state lithium grid storage modules and automated power-shedding safety controllers.',
      'Deploying intelligent wind turbine array monitors and thermal grid load-balancers powered by custom edge neural nets.',
      'Pioneering next-generation geothermal drilling feedback systems and regional biomass converter units for rural energy autonomy.',
      'Developing micro-hydroelectric generation modules and municipal grid synchronization systems for river-adjacent communities.'
    ]
  },
  Retail: {
    prefixes: ['Swift', 'Smart', 'Omni', 'Direct', 'Shop', 'Market', 'Cart', 'Buy', 'Trade', 'Prime', 'Local', 'Velvet', 'Aura', 'Urban', 'Silk', 'Atlas', 'Nova', 'Apex', 'Vanguard', 'Meridian', 'Metro', 'Crest', 'Nook', 'Bazaar', 'Avenue'],
    suffixes: ['Retail', 'Shop', 'Market', 'Cart', 'Hub', 'Outlet', 'Boutique', 'Trade', 'Brands', 'Store', 'Direct', 'Mart', 'Co', 'Goods', 'Supply', 'Style', 'Wear', 'Threads', 'Craft'],
    logoColors: ['from-amber-500 to-orange-600', 'from-orange-500 to-red-600', 'from-yellow-500 to-amber-600', 'from-rose-500 to-orange-600', 'from-orange-600 to-yellow-500'],
    descriptions: [
      'Powering automated local hyper-fulfillment operations and direct-to-consumer digital marketplace architectures with machine learning.',
      'Curating ethical, sustainable consumer lifestyle goods, smart apparel, and zero-waste packaging alternatives globally.',
      'Designing intelligent brick-and-mortar checkout systems and automated shelf inventory trackers using computer vision.',
      'Creating personalized subscription box experiences and direct farm-to-table gourmet dry good distribution channels.',
      'Optimizing international retail logistics networks and automated pricing engines based on real-time market trends.'
    ]
  },
  Healthcare: {
    prefixes: ['Harmonic', 'Bio', 'Care', 'Medi', 'Health', 'Life', 'Pulse', 'Neuro', 'Gene', 'Path', 'Heart', 'Well', 'Heal', 'Omni', 'Synapse', 'Cortex', 'Aegis', 'Cell', 'Helix', 'Vital', 'Soma', 'Sano', 'Cura', 'Aura'],
    suffixes: ['Health', 'Care', 'Labs', 'Bio', 'Diagnostics', 'Therapeutics', 'Med', 'Systems', 'Clinic', 'Science', 'Medical', 'Genetics', 'Solutions', 'Group', 'Rx', 'Link', 'Path', 'Cure'],
    logoColors: ['from-rose-500 to-pink-600', 'from-pink-500 to-purple-600', 'from-red-500 to-rose-600', 'from-purple-500 to-indigo-600', 'from-rose-600 to-pink-500'],
    descriptions: [
      'Designing intuitive hospital clinical workflows and patient monitoring systems that augment diagnostics through real-time telemetry.',
      'Pioneering custom gene-sequencing software and CRISPR targeting simulators to streamline clinical rare-disease therapy trials.',
      'Developing AI-assisted diagnostic imaging analyzers and automated radiotherapy dose calculative engines.',
      'Building secure, patient-owned health record ledgers and decentralized telemedicine consulting suites for rural access.',
      'Manufacturing non-invasive wearable biometric sensors and real-time early cardiovascular warning engines.'
    ]
  },
  Logistics: {
    prefixes: ['BlueSky', 'Swift', 'Route', 'Cargo', 'Fleet', 'Track', 'Fast', 'Air', 'Ocean', 'Port', 'Link', 'Hub', 'Flow', 'Grid', 'Ship', 'Express', 'Apex', 'Nexus', 'Horizon', 'Voyager', 'Global', 'Direct', 'Vektor', 'Trans'],
    suffixes: ['Logistics', 'Express', 'Cargo', 'Transit', 'Fleet', 'Shipping', 'Supply', 'Transport', 'Freight', 'Hub', 'Line', 'Network', 'Carrier', 'Forwarding', 'Solutions', 'Link', 'Port', 'Move', 'Run'],
    logoColors: ['from-cyan-500 to-blue-600', 'from-blue-500 to-indigo-600', 'from-sky-500 to-cyan-600', 'from-cyan-600 to-teal-600', 'from-blue-600 to-cyan-500'],
    descriptions: [
      'Optimizing container shipment routes and real-time cargo tracking networks using edge telemetry and autonomous dispatch models.',
      'Developing smart automated warehouse drones and robotic pick-and-pack fulfillment optimization operating software.',
      'Pioneering local carbon-neutral electric bike delivery logistics and predictive urban route cluster aggregation.',
      'Providing cloud-hosted end-to-end cold-chain vaccine shipping containers and real-time temperature telemetry feeds.',
      'Optimizing multi-modal cargo operations, harbor crane wait times, and customs clearance paperwork queues using machine learning.'
    ]
  }
};

const sizes = [
  '10-50 employees',
  '50-100 employees',
  '100-250 employees',
  '250-500 employees',
  '500+ employees',
  '1000+ employees'
];

const locations = [
  'San Francisco, CA',
  'New York, NY',
  'Austin, TX',
  'Seattle, WA',
  'Boston, MA',
  'Chicago, IL',
  'Denver, CO',
  'Atlanta, GA',
  'San Diego, CA',
  'Miami, FL',
  'Los Angeles, CA',
  'Portland, OR',
  'Salt Lake City, UT',
  'Dallas, TX',
  'Houston, TX',
  'Charlotte, NC',
  'Phoenix, AZ',
  'Detroit, MI',
  'Philadelphia, PA',
  'Nashville, TN',
  'Minneapolis, MN',
  'Boulder, CO'
];

const generateCompanies = (): Company[] => {
  const result = [...starterCompanies];
  const usedNames = new Set(starterCompanies.map(c => c.name));
  const categoryKeys = Object.keys(categoryData);

  let i = 0;
  while (result.length < 105) {
    const category = categoryKeys[i % categoryKeys.length];
    const data = categoryData[category];
    
    const pIndex = (i * 7) % data.prefixes.length;
    const sIndex = (i * 13) % data.suffixes.length;
    
    const prefix = data.prefixes[pIndex];
    const suffix = data.suffixes[sIndex];
    
    let name = `${prefix} ${suffix}`;
    
    if (usedNames.has(name)) {
      name = `${prefix} ${suffix} Group`;
    }
    if (usedNames.has(name)) {
      name = `${prefix} ${suffix} Systems`;
    }
    if (usedNames.has(name)) {
      name = `${prefix} ${suffix} ${i}`;
    }

    usedNames.add(name);

    const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const hrEmail = i % 2 === 0 ? `careers@${cleanName}.example.com` : `talent@${cleanName}.example.com`;
    const websiteUrl = `https://${cleanName}.example.com`;
    
    const dIndex = i % data.descriptions.length;
    const logoColor = data.logoColors[i % data.logoColors.length];
    const size = sizes[i % sizes.length];
    const location = locations[i % locations.length];

    result.push({
      id: `comp-${result.length + 1}`,
      name,
      category,
      logoColor,
      description: data.descriptions[dIndex],
      hrEmail,
      websiteUrl,
      location,
      size,
      socials: {
        linkedin: `https://linkedin.com/company/${cleanName}-example`,
        twitter: `https://x.com/${cleanName}_example`,
        instagram: `https://instagram.com/${cleanName}.example`
      }
    });

    i++;
  }

  return result;
};

export const mockCompanies = generateCompanies();

export const defaultTemplates: ApplicationTemplate[] = [
  {
    id: 'temp-1',
    name: 'Cold Outreach (General)',
    subject: 'Inquiry: Job Opportunities at [Company Name] - [Applicant Name]',
    body: `Dear [Company Name] Recruiting Team,

I hope this message finds you well.

I have been following [Company Name]’s incredible work in [Company Category], particularly your focus on [Company Focus], and I am extremely impressed by your mission and technological direction.

I am a skilled [Job Role] with experience in [Key Skill]. Given my background in designing highly scalable interfaces and optimization pipelines, I would love to explore how my skills can contribute to your engineering efforts.

Are you open to a brief, 10-minute introductory call next week to discuss potential opportunities or upcoming openings on your team?

I have attached my portfolio ([Portfolio URL]) and resume for your reference.

Thank you for your time and consideration, and I look with excitement toward the opportunity to connect.

Sincerely,
[Applicant Name]`,
  },
  {
    id: 'temp-2',
    name: 'Specific Job Application',
    subject: 'Application: [Job Role] - [Applicant Name] - [Company Name]',
    body: `Dear Talent Acquisition Team at [Company Name],

I am writing to express my enthusiastic interest in joining [Company Name] as a [Job Role].

Your dedication to innovation within the [Company Category] sector aligns perfectly with my career aspirations. I am particularly drawn to your recent initiatives in creating seamless products that redefine user experiences.

In my previous roles, I successfully deployed systems utilizing [Key Skill], which helped teams solve complex workflow bottlenecks and scale performance. I believe this experience makes me an excellent candidate to contribute value to [Company Name] from day one.

You can learn more about my technical background and view my case studies at [Portfolio URL].

Thank you for reviewing my application. I look forward to the possibility of discussing how my technical skills and culture-first mindset align with your team’s immediate goals.

Best regards,
[Applicant Name]`,
  },
  {
    id: 'temp-3',
    name: 'Networking / Culture Check',
    subject: 'Exploring [Company Name]: Job Application Inquiry - [Applicant Name]',
    body: `Hi there,

I hope you're having a productive week.

I'm reaching out because I'm a massive fan of [Company Name]'s product design and engineering culture. As a [Job Role], I've been seeking teams that value rigorous development patterns, highly-collaborative environments, and modern tech stacks like [Key Skill].

I'm currently looking for my next role, and [Company Name] is at the top of my list of ideal places to work.

If your schedule permits, I'd love to ask a couple of quick questions about what it’s like to develop on your team, what tech challenges you're currently tackling, and what qualities you look for in new team members.

Thank you so much for your time and your contributions to the [Company Category] industry!

Warmly,
[Applicant Name]`,
  },
];
