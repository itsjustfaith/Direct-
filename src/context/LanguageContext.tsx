/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Company, ApplicationTemplate } from '../types';

export type Language = 'en' | 'es' | 'ar';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
  t: (key: string, replacements?: Record<string, string | number>) => string;
  translateCategory: (category: string) => string;
  translateCompany: (company: Company) => Company;
  translateTemplate: (template: ApplicationTemplate) => ApplicationTemplate;
  getCompanyFocus: (company: Company) => string;
}

const UI_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    appName: 'Direct!',
    subtitle: 'Direct your CV to decision makers.',
    accelerate: 'Accelerate your applications.',
    description: 'Use Direct! to bypass traditional portals. Research verified companies, scan QR codes to browse careers on your phone, and generate high-conversion email pitches in the Workspace panel instantly.',
    verifiedProfiles: 'Verified Company Profiles',
    activeProfiles: 'Active Profiles',
    activeProfile: 'Active Profile',
    resetCategory: 'Reset Category',
    noCompaniesFound: 'No companies found',
    noCompaniesDesc: 'We couldn\'t find any profiles matching "{query}" in "{category}". Try adjusting your keywords.',
    clearFilters: 'Clear Search Filters',
    searchPlaceholder: 'Search companies, roles, or keywords...',
    allCategories: 'All Categories',
    activeDraft: 'Active Draft',
    draftOutreachDetails: 'Draft outreach details',
    applicationWorkspace: 'Application Workspace',
    draftOutreachSubtitle: 'Draft personalized outreach emails instantly',
    activeCompany: 'Active: {name}',
    customizeVariables: 'Customize Template Variables',
    applicantNameLabel: 'Applicant Name',
    applicantNamePlaceholder: 'Your Full Name',
    targetJobRoleLabel: 'Target Job Role',
    jobRolePlaceholder: 'Enter Job Role',
    primaryCoreSkillLabel: 'Primary Core Skill',
    keySkillPlaceholder: 'Enter key skills',
    portfolioResumeLinkLabel: 'Portfolio / Resume Link',
    portfolioUrlPlaceholder: 'Add your portfolio link ',
    selectOutreachStyle: 'Select Outreach Style',
    interactiveEmailDraft: 'Interactive Email Draft',
    resetDraft: 'Reset Draft',
    noteResume: '**NOTE: You have to physically attach your resume in your email draft',
    emailSubjectLinePlaceholder: 'Email Subject Line',
    emailContentPlaceholder: 'Your email content will be drafted here...',
    quickSetupTip: 'Quick Setup Tip',
    quickSetupDesc: 'Select a company from the directory using the "Draft Email" button to automatically inject their HR details, industry category, and tailored business focus into this outreach draft!',
    readyToSend: 'Ready to send to:',
    selectCompanyFirst: 'Select a company card first to send an email',
    copyMessage: 'Copy Message',
    copied: 'Copied!',
    sendOutreach: 'Send Outreach',
    footerNote: '© 2026 Direct! Hub. Handcrafted for fast career handoff.',
    footerPrivacy: 'All data is maintained locally for your privacy.',
    locationLabel: 'Location',
    sizeLabel: 'Company Size',
    careersWebsite: 'Careers Website',
    hrContact: 'HR Email Contact',
    draftEmailBtn: 'Draft Email',
    contactHrBtn: 'Contact HR',
    employees: 'employees',
    activeProfilesBadge: '{count} Active {profiles}',
    activeDraftBtn: 'Active Draft ({name})',
    mobileCareerScan: 'Mobile Career Scan',
    visitSite: 'Visit Site',
    qrScanInstructions: 'Scan with mobile camera to browse careers page on your phone.'
  },
  es: {
    appName: 'Direct!',
    subtitle: 'Envía tu CV directo a los tomadores de decisiones.',
    accelerate: 'Acelera tus solicitudes.',
    description: 'Utiliza Direct! para evitar los portales tradicionales. Investiga empresas verificadas, escanea códigos QR para buscar empleo en tu teléfono y genera correos de presentación de alta conversión en el panel de Workspace al instante.',
    verifiedProfiles: 'Perfiles de Empresas Verificados',
    activeProfiles: 'Perfiles Activos',
    activeProfile: 'Perfil Activo',
    resetCategory: 'Restablecer Categoría',
    noCompaniesFound: 'No se encontraron empresas',
    noCompaniesDesc: 'No pudimos encontrar perfiles que coincidan con "{query}" en "{category}". Intenta ajustar tus palabras clave.',
    clearFilters: 'Limpiar Filtros de Búsqueda',
    searchPlaceholder: 'Buscar empresas, roles o palabras clave...',
    allCategories: 'Todas las Categorías',
    activeDraft: 'Borrador Activo',
    draftOutreachDetails: 'Borrador de detalles de contacto',
    applicationWorkspace: 'Espacio de Trabajo',
    draftOutreachSubtitle: 'Redacta correos de contacto personalizados al instante',
    activeCompany: 'Activo: {name}',
    customizeVariables: 'Personalizar Variables del Modelo',
    applicantNameLabel: 'Nombre del Candidato',
    applicantNamePlaceholder: 'Tu Nombre Completo',
    targetJobRoleLabel: 'Rol de Trabajo Objetivo',
    jobRolePlaceholder: 'Ingresa el Rol de Trabajo',
    primaryCoreSkillLabel: 'Habilidad Principal Core',
    keySkillPlaceholder: 'Ingresa tus habilidades clave',
    portfolioResumeLinkLabel: 'Enlace de Portafolio / Currículum',
    portfolioUrlPlaceholder: 'Agrega el enlace de tu portafolio',
    selectOutreachStyle: 'Seleccionar Estilo del Mensaje',
    interactiveEmailDraft: 'Borrador Interactivo de Correo',
    resetDraft: 'Restablecer Borrador',
    noteResume: '**NOTA: Debes adjuntar físicamente tu currículum en el borrador de tu correo',
    emailSubjectLinePlaceholder: 'Línea de Asunto del Correo',
    emailContentPlaceholder: 'El contenido de tu correo se redactará aquí...',
    quickSetupTip: 'Consejo de Configuración Rápida',
    quickSetupDesc: '¡Selecciona una empresa del directorio usando el botón "Redactar Correo" para insertar automáticamente sus detalles de recursos humanos, categoría de industria y enfoque comercial personalizado en este borrador!',
    readyToSend: 'Listo para enviar a:',
    selectCompanyFirst: 'Selecciona primero una tarjeta de empresa para enviar un correo',
    copyMessage: 'Copiar Mensaje',
    copied: '¡Copiado!',
    sendOutreach: 'Enviar Mensaje',
    footerNote: '© 2026 Direct! Hub. Hecho a mano para una rápida inserción profesional.',
    footerPrivacy: 'Todos los datos se mantienen localmente para tu privacidad.',
    locationLabel: 'Ubicación',
    sizeLabel: 'Tamaño de la Empresa',
    careersWebsite: 'Sitio Web de Empleo',
    hrContact: 'Contacto de RRHH',
    draftEmailBtn: 'Redactar Correo',
    contactHrBtn: 'Contactar RRHH',
    employees: 'empleados',
    activeProfilesBadge: '{count} {profiles} Activos',
    activeDraftBtn: 'Borrador Activo ({name})',
    mobileCareerScan: 'Escaneo de Carrera Móvil',
    visitSite: 'Visitar Sitio',
    qrScanInstructions: 'Escanea con la cámara del móvil para explorar la página de empleo en tu teléfono.'
  },
  ar: {
    appName: 'Direct!',
    subtitle: 'وجه سيرتك الذاتية مباشرةً إلى صناع القرار.',
    accelerate: 'سرّع وتيرة تقديم طلباتك.',
    description: 'استخدم Direct! لتجاوز بوابات التوظيف التقليدية. ابحث في الشركات المعتمدة، وامسح رموز الاستجابة السريعة (QR) لتصفح الوظائف على هاتفك، وأنشئ رسائل تقديم بريدية عالية التأثير في لوحة مساحة العمل فوراً.',
    verifiedProfiles: 'ملفات الشركات المعتمدة',
    activeProfiles: 'ملفات نشطة',
    activeProfile: 'ملف نشط',
    resetCategory: 'إعادة تعيين الفئة',
    noCompaniesFound: 'لم يتم العثور على شركات',
    noCompaniesDesc: 'لم نتمكن من العثور على أي ملفات تطابق "{query}" في "{category}". جرب تعديل كلمات البحث.',
    clearFilters: 'مسح فلاتر البحث',
    searchPlaceholder: 'ابحث عن الشركات، الأدوار، أو الكلمات المفتاحية...',
    allCategories: 'جميع الفئات',
    activeDraft: 'المسودة النشطة',
    draftOutreachDetails: 'صياغة تفاصيل التواصل',
    applicationWorkspace: 'مساحة عمل التقديم',
    draftOutreachSubtitle: 'صمم رسائل تواصل بريدية مخصصة فوراً',
    activeCompany: 'النشط: {name}',
    customizeVariables: 'تخصيص متغيرات النموذج',
    applicantNameLabel: 'اسم المتقدم',
    applicantNamePlaceholder: 'اسمك الكامل',
    targetJobRoleLabel: 'الدور الوظيفي المستهدف',
    jobRolePlaceholder: 'أدخل الدور الوظيفي',
    primaryCoreSkillLabel: 'المهارة الأساسية الكبرى',
    keySkillPlaceholder: 'أدخل المهارات الأساسية',
    portfolioResumeLinkLabel: 'رابط معرض الأعمال / السيرة الذاتية',
    portfolioUrlPlaceholder: 'أضف رابط معرض أعمالك',
    selectOutreachStyle: 'اختر أسلوب التواصل',
    interactiveEmailDraft: 'مسودة البريد الإلكتروني التفاعلية',
    resetDraft: 'إعادة تعيين المسودة',
    noteResume: '**ملاحظة: يجب عليك إرفاق سيرتك الذاتية يدوياً في مسودة بريدك الإلكتروني',
    emailSubjectLinePlaceholder: 'عنوان موضوع البريد الإلكتروني',
    emailContentPlaceholder: 'سيتم صياغة محتوى بريدك الإلكتروني هنا...',
    quickSetupTip: 'نصيحة للإعداد السريع',
    quickSetupDesc: 'اختر شركة من الدليل باستخدام زر "صياغة البريد" لإدراج تفاصيل الموارد البشرية، فئة الصناعة، والتركيز التجاري المخصص تلقائياً في هذه المسودة!',
    readyToSend: 'جاهز للإرسال إلى:',
    selectCompanyFirst: 'اختر بطاقة الشركة أولاً لإرسال بريد إلكتروني',
    copyMessage: 'نسخ الرسالة',
    copied: 'تم النسخ!',
    sendOutreach: 'إرسال البريد',
    footerNote: '© ٢٠٢٦ Direct! Hub. صُنع يدوياً لتسريع انتقالك المهني.',
    footerPrivacy: 'يتم حفظ جميع البيانات محلياً لخصوصيتك.',
    locationLabel: 'الموقع',
    sizeLabel: 'حجم الشركة',
    careersWebsite: 'موقع الوظائف',
    hrContact: 'بريد الموارد البشرية',
    draftEmailBtn: 'صياغة البريد',
    contactHrBtn: 'اتصال بالموارد البشرية',
    employees: 'موظف',
    activeProfilesBadge: '{count} {profiles}',
    activeDraftBtn: 'المسودة النشطة ({name})',
    mobileCareerScan: 'مسح الوظائف بالهاتف',
    visitSite: 'زيارة الموقع',
    qrScanInstructions: 'امسح بكاميرا الهاتف لتصفح صفحة الوظائف على هاتفك.'
  }
};

const CATEGORY_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    'All Categories': 'All Categories',
    'Software': 'Software',
    'Finance': 'Finance',
    'Energy': 'Energy',
    'Retail': 'Retail',
    'Healthcare': 'Healthcare',
    'Logistics': 'Logistics'
  },
  es: {
    'All Categories': 'Todas las Categorías',
    'Software': 'Software',
    'Finance': 'Finanzas',
    'Energy': 'Energía',
    'Retail': 'Venta al por menor',
    'Healthcare': 'Atención médica',
    'Logistics': 'Logística'
  },
  ar: {
    'All Categories': 'جميع الفئات',
    'Software': 'برمجيات',
    'Finance': 'المالية',
    'Energy': 'الطاقة',
    'Retail': 'التجزئة',
    'Healthcare': 'الرعاية الصحية',
    'Logistics': 'اللوجستيات'
  }
};

const LOCATION_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  es: {
    'San Francisco, CA': 'San Francisco, CA',
    'New York, NY': 'Nueva York, NY',
    'Austin, TX': 'Austin, TX',
    'Seattle, WA': 'Seattle, WA',
    'Boston, MA': 'Boston, MA',
    'Chicago, IL': 'Chicago, IL'
  },
  ar: {
    'San Francisco, CA': 'سان فرانسيسكو، كاليفورنيا',
    'New York, NY': 'نيويورك، نيويورك',
    'Austin, TX': 'أوستن، تكساس',
    'Seattle, WA': 'سياتل، واشنطن',
    'Boston, MA': 'بوسطن، ماساتشوستس',
    'Chicago, IL': 'شيكاغو، إلينوي'
  }
};

const SIZE_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  es: {
    '150-250 employees': '150-250 empleados',
    '500+ employees': 'Más de 500 empleados',
    '50-100 employees': '50-100 empleados',
    '1000+ employees': 'Más de 1000 empleados',
    '100-200 employees': '100-200 empleados',
    '300-500 employees': '300-500 empleados'
  },
  ar: {
    '150-250 employees': '١٥٠-٢٥٠ موظفاً',
    '500+ employees': 'أكثر من ٥٠٠ موظف',
    '50-100 employees': '٥٠-١٠٠ موظف',
    '1000+ employees': 'أكثر من ١٠٠٠ موظف',
    '100-200 employees': '١٠٠-٢٠٠ موظف',
    '300-500 employees': '٣٠٠-٥٠٠ موظف'
  }
};

// Map company focusing areas
const COMPANY_FOCUS_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    'comp-1': 'cloud infrastructure tools and AI integration systems',
    'comp-2': 'secure, low-latency fintech solutions and wealth management APIs',
    'comp-3': 'clean energy microgrids and smart localized distribution platforms',
    'comp-4': 'automated localized fulfillment architectures and e-commerce ML networks',
    'comp-5': 'intuitive clinic workflows and real-time patient diagnostic telemetry',
    'comp-6': 'autonomous fleet dispatch algorithms and cargo edge tracking platforms',
    'software': 'high-performance cloud tools and modern scalable system architectures',
    'finance': 'secure algorithmic fintech services and ledger technologies',
    'energy': 'clean energy microgrid networks and climate optimization systems',
    'retail': 'ethical, zero-waste supply chains and smart fulfillment logistics',
    'healthcare': 'intuitive clinical diagnostic software and patient telemetry integration',
    'logistics': 'automated routing algorithms, autonomous dispatch, and warehouse flow models',
    'default': 'innovative industry operations and system design'
  },
  es: {
    'comp-1': 'herramientas de infraestructura en la nube y sistemas de integración de IA',
    'comp-2': 'soluciones fintech seguras de baja latencia y APIs de gestión patrimonial',
    'comp-3': 'microredes de energía limpia y plataformas inteligentes de distribución localizada',
    'comp-4': 'arquitecturas automatizadas de cumplimiento local y redes de ML para comercio electrónico',
    'comp-5': 'flujos de trabajo clínicos intuitivos y telemetría de diagnóstico de pacientes en tiempo real',
    'comp-6': 'algoritmos autónomos de despacho de flotas y plataformas de seguimiento de carga en el borde',
    'software': 'herramientas en la nube de alto rendimiento y arquitecturas de sistemas modernas y escalables',
    'finance': 'servicios fintech algorítmicos seguros y tecnologías de libro contable',
    'energy': 'redes de microredes de energía limpia y sistemas de optimización climática',
    'retail': 'cadenas de suministro éticas con desperdicio cero y logística de cumplimiento inteligente',
    'healthcare': 'software de diagnóstico clínico intuitivo e integración de telemetría de pacientes',
    'logistics': 'algoritmos de enrutamiento automatizados, despacho autónomo y modelos de flujo de almacén',
    'default': 'operaciones industriales innovadoras y diseño de sistemas'
  },
  ar: {
    'comp-1': 'أدوات البنية التحتية السحابية وأنظمة تكامل الذكاء الاصطناعي',
    'comp-2': 'حلول التكنولوجيا المالية الآمنة ومنخفضة زمن الاستجابة وواجهات برمجة تطبيقات إدارة الثروات',
    'comp-3': 'شبكات الطاقة النظيفة الصغيرة ومنصات التوزيع المحلية الذكية',
    'comp-4': 'بنى تلبية الطلبات المحلية المؤتمتة وشبكات تعلم الآلة للتجارة الإلكترونية',
    'comp-5': 'سير العمل السريري البديهي والقياس الطبي والتشخيصي للمرضى في الوقت الفعلي',
    'comp-6': 'خوارزميات الإرسال الذاتي لأسطول النقل ومنصات تتبع الشحنات الطرفية',
    'software': 'أدوات سحابية عالية الأداء وبنى برمجية حديثة وقابلة للتوسع',
    'finance': 'خدمات التكنولوجيا المالية الخوارزمية الآمنة وتقنيات الدفاتر المحاسبية الرقمية',
    'energy': 'شبكات الطاقة النظيفة الصغيرة وأنظمة التحسين البيئي والمناخي',
    'retail': 'سلاسل التوريد الأخلاقية الخالية من الهدر ولوجستيات التلبية الذكية',
    'healthcare': 'برامج التشخيص السريري البديهية وتكامل تتبع العلامات الحيوية للمرضى',
    'logistics': 'خوارزميات التوجيه المؤتمتة، والإرسال الذاتي، ونماذج تدفق المستودعات',
    'default': 'العمليات الصناعية المبتكرة وتصميم النظم الهندسية'
  }
};

const COMPANY_DESC_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  es: {
    'Vivid Tech': 'Desarrollo de herramientas en la nube de alto rendimiento e integraciones de IA empresarial para agilizar las operaciones de desarrollo.',
    'Apex Finance': 'Ingeniería de infraestructura fintech segura y de baja latencia y herramientas de gestión de patrimonio algorítmicas de última generación.',
    'GreenPulse': 'Pioneros en plataformas de optimización de energía limpia y microredes de distribución solar descentralizadas para acelerar la neutralidad de carbono urbana.',
    'SwiftRetail': 'Impulsando operaciones de cumplimiento local automatizadas y arquitecturas de mercado digital directo al consumidor con aprendizaje automático.',
    'Harmonic Health': 'Diseñando flujos de trabajo clínicos hospitalarios intuitivos y sistemas de monitoreo de pacientes que aumentan los diagnósticos.',
    'BlueSky Logistics': 'Optimización de rutas de envío de contenedores y redes de seguimiento de carga en tiempo real utilizando telemetría de borde.',
    // Category dynamic descriptions
    'Developing high-performance cloud tools and enterprise AI integrations to streamline developer operations and modern micro-frontends.':
      'Desarrollo de herramientas en la nube de alto rendimiento e integraciones de IA empresarial para optimizar operaciones de desarrollo y microfrontends modernos.',
    'Building next-generation collaborative workspace tools and high-performance developer frameworks to accelerate engineering velocity.':
      'Construcción de herramientas de espacio de trabajo colaborativo de próxima generación y frameworks de desarrollo de alto rendimiento.',
    'Pioneering decentralized cloud databases, serverless computing solutions, and advanced machine learning deployment models.':
      'Pioneros en bases de datos en la nube descentralizadas, soluciones de computación sin servidor y modelos avanzados de aprendizaje automático.',
    'Creating consumer-facing mobile solutions and responsive SaaS dashboards focused on simplifying complex task flows and data models.':
      'Creación de soluciones móviles orientadas al consumidor y paneles SaaS interactivos enfocados en simplificar flujos de trabajo complejos.',
    'Developing high-performance real-time telemetry systems and collaborative automation tools for modern tech-focused engineering teams.':
      'Desarrollo de sistemas de telemetría en tiempo real y herramientas de automatización colaborativa para equipos de ingeniería modernos.',
    'Engineering secure, low-latency fintech infrastructure and next-generation algorithmic wealth management tools for institutional trading.':
      'Ingeniería de infraestructura fintech segura y de baja latencia y herramientas de gestión patrimonial algorítmica.',
    'Providing decentralized financial liquidity layers and multi-chain digital asset wallets with automated cryptographic auditing.':
      'Suministro de capas de liquidez financiera descentralizada y monederos digitales de activos con auditoría criptográfica.',
    'Pioneering retail banking accessibility with AI-powered personalized savings plans, micro-lending platforms, and secure transaction ledgers.':
      'Acceso a la banca minorista con planes de ahorro personalizados con IA, plataformas de microcrédito y libros de transacciones.',
    'Optimizing commercial investment portfolios using predictive analytics, real-time risk assessment matrices, and smart hedge engines.':
      'Optimización de carteras de inversión utilizando analítica predictiva y motores de cobertura inteligentes.',
    'Pioneering secure contactless payment rails and merchant settlement solutions designed for global scale and zero downtime.':
      'Pioneros en pasarelas de pago sin contacto seguras y soluciones de liquidación diseñadas para escala global.',
    'Pioneering clean energy optimization platforms and decentralized solar distribution microgrids to accelerate urban carbon neutrality.':
      'Plataformas de optimización de energía limpia y microredes solares para acelerar la neutralidad de carbono.',
    'Manufacturing high-capacity solid-state lithium grid storage modules and automated power-shedding safety controllers.':
      'Fabricación de módulos de almacenamiento de litio de alta capacidad y controladores de seguridad.',
    'Deploying intelligent wind turbine array monitors and thermal grid load-balancers powered by custom edge neural nets.':
      'Despliegue de monitores de turbinas eólicas inteligentes y balanceadores de carga térmica con redes neuronales.',
    'Pioneering next-generation geothermal drilling feedback systems and regional biomass converter units for rural energy autonomy.':
      'Sistemas de perforación geotérmica y unidades de conversión de biomasa para autonomía rural.',
    'Developing micro-hydroelectric generation modules and municipal grid synchronization systems for river-adjacent communities.':
      'Desarrollo de módulos de generación hidroeléctrica y sistemas de sincronización de red.',
    'Powering automated local hyper-fulfillment operations and direct-to-consumer digital marketplace architectures with machine learning.':
      'Operaciones de cumplimiento local automatizadas y comercio electrónico directo al consumidor con aprendizaje automático.',
    'Curating ethical, sustainable consumer lifestyle goods, smart apparel, and zero-waste packaging alternatives globally.':
      'Curaduría de bienes de estilo de vida éticos, ropa inteligente y empaques sin desperdicios.',
    'Designing intelligent brick-and-mortar checkout systems and automated shelf inventory trackers using computer vision.':
      'Diseño de sistemas de pago en tienda física inteligentes y seguimiento de inventario con visión artificial.',
    'Creating personalized subscription box experiences and direct farm-to-table gourmet dry good distribution channels.':
      'Creación de experiencias de suscripción personalizadas y canales de distribución directa del campo a la mesa.',
    'Optimizing international retail logistics networks and automated pricing engines based on real-time market trends.':
      'Optimización de redes logísticas de venta minorista y motores de precios automatizados en tiempo real.',
    'Designing intuitive hospital clinical workflows and patient monitoring systems that augment diagnostics through real-time telemetry.':
      'Diseño de flujos de trabajo clínicos intuitivos y sistemas de monitoreo de pacientes con telemetría en tiempo real.'
  },
  ar: {
    'Vivid Tech': 'تطوير أدوات سحابية عالية الأداء وحلول الذكاء الاصطناعي للمؤسسات لتسريع عمليات التطوير والبرمجة.',
    'Apex Finance': 'هندسة البنية التحتية المالية الآمنة ومنخفضة زمن الاستجابة، وأدوات إدارة الثروات الخوارزمية المتطورة للشركات والجهات الكبرى.',
    'GreenPulse': 'ريادة منصات تحسين الطاقة النظيفة وشبكات توزيع الطاقة الشمسية اللامركزية لتسريع تحقيق الحياد الكربوني في المدن.',
    'SwiftRetail': 'دعم عمليات تلبية الطلبات المحلية المؤتمتة وبنى الأسواق الرقمية المباشرة للمستهلك باستخدام تقنيات تعلم الآلة.',
    'Harmonic Health': 'تصميم سير عمل سريري بديهي للمستشفيات وأنظمة مراقبة المرضى التي تدعم التشخيص عبر القياس والتحليل الفوري.',
    'BlueSky Logistics': 'تحسين مسارات شحن الحاويات وشبكات تتبع الشحنات في الوقت الفعلي باستخدام القياس اللاسلكي والأجهزة الطرفية.',
    // Category dynamic descriptions
    'Developing high-performance cloud tools and enterprise AI integrations to streamline developer operations and modern micro-frontends.':
      'تطوير أدوات سحابية عالية الأداء وتكاملات ذكاء اصطناعي للمؤسسات لتبسيط عمليات المطورين وواجهات الويب الحديثة.',
    'Building next-generation collaborative workspace tools and high-performance developer frameworks to accelerate engineering velocity.':
      'بناء أدوات مساحة عمل تعاونية من الجيل القادم وإطارات عمل عالية الأداء لتسريع وتيرة الهندسة البرمجية.',
    'Pioneering decentralized cloud databases, serverless computing solutions, and advanced machine learning deployment models.':
      'ريادة قواعد البيانات السحابية اللامركزية، حلول الحوسبة بدون خوادم، ونماذج نشر تعلم الآلة المتقدمة.',
    'Creating consumer-facing mobile solutions and responsive SaaS dashboards focused on simplifying complex task flows and data models.':
      'إنشاء حلول هاتف محمولة للمستهلكين ولوحات معلومات SaaS سريعة الاستجابة لتبسيط تدفقات المهام المعقدة.',
    'Developing high-performance real-time telemetry systems and collaborative automation tools for modern tech-focused engineering teams.':
      'تطوير أنظمة قياس عن بعد عالية الأداء في الوقت الفعلي وأدوات أتمتة تعاونية لفرق الهندسة الحديثة.',
    'Engineering secure, low-latency fintech infrastructure and next-generation algorithmic wealth management tools for institutional trading.':
      'هندسة بنية تحتية آمنة للتكنولوجيا المالية ومنخفضة زمن الاستجابة وأدوات إدارة ثروات خوارزمية للتداول المؤسسي.',
    'Providing decentralized financial liquidity layers and multi-chain digital asset wallets with automated cryptographic auditing.':
      'توفير طبقات سيولة مالية لامركزية ومحافظ أصول رقمية متعددة السلاسل مع تدقيق تشفيري مؤتمت.',
    'Pioneering retail banking accessibility with AI-powered personalized savings plans, micro-lending platforms, and secure transaction ledgers.':
      'ريادة تيسير الخدمات المصرفية للأفراد بخطط ادخار مخصصة بالذكاء الاصطناعي، ومنصات الإقراض المتناهي الصغر.',
    'Optimizing commercial investment portfolios using predictive analytics, real-time risk assessment matrices, and smart hedge engines.':
      'تحسين محافظ الاستثمار التجاري باستخدام التحليلات التنبؤية، ومصفوفات تقييم المخاطر في الوقت الفعلي.',
    'Pioneering secure contactless payment rails and merchant settlement solutions designed for global scale and zero downtime.':
      'ريادة مسارات الدفع الآمنة اللاتلامسية وحلول تسوية التجار المصممة للنطاق العالمي.',
    'Pioneering clean energy optimization platforms and decentralized solar distribution microgrids to accelerate urban carbon neutrality.':
      'ريادة منصات تحسين الطاقة النظيفة والشبكات الصغيرة لتوزيع الطاقة الشمسية لتسريع الحياد الكربوني.',
    'Manufacturing high-capacity solid-state lithium grid storage modules and automated power-shedding safety controllers.':
      'تصنيع وحدات تخزين شبكية ليثيوم عالية السعة وحاويات تحكم ذكية للأمان الكهربائي.',
    'Deploying intelligent wind turbine array monitors and thermal grid load-balancers powered by custom edge neural nets.':
      'نشر أجهزة مراقبة ذكية لتوربينات الرياح وموازنات الحمل الحراري للشبكات المدعومة بالذكاء الاصطناعي.',
    'Pioneering next-generation geothermal drilling feedback systems and regional biomass converter units for rural energy autonomy.':
      'ريادة أنظمة تغذية راجعة للحفر الحراري الأرضي ووحدات تحويل الكتلة الحيوية للحكم الذاتي للطاقة الريفية.',
    'Developing micro-hydroelectric generation modules and municipal grid synchronization systems for river-adjacent communities.':
      'تطوير وحدات توليد طاقة كهرومائية صغيرة وأنظمة مزامنة الشبكة البلدية للمجتمعات المجاورة للأنهار.',
    'Powering automated local hyper-fulfillment operations and direct-to-consumer digital marketplace architectures with machine learning.':
      'دعم عمليات تلبية الطلبات المحلية الفائقة الأتمتة وهندسة الأسواق الرقمية المباشرة للمستهلكين.',
    'Curating ethical, sustainable consumer lifestyle goods, smart apparel, and zero-waste packaging alternatives globally.':
      'العناية بالسلع الاستهلاكية الأخلاقية والمستدامة، والملابس الذكية، وحلول التغليف الخالية من النفايات.',
    'Designing intelligent brick-and-mortar checkout systems and automated shelf inventory trackers using computer vision.':
      'تصميم أنظمة دفع ذكية في المتاجر وتتبع المخزون التلقائي على الأرفف باستخدام الرؤية الحاسوبية.',
    'Creating personalized subscription box experiences and direct farm-to-table gourmet dry good distribution channels.':
      'إنشاء تجارب صناديق اشتراك مخصصة وقنوات توزيع السلع الجافة مباشرة من المزرعة إلى المائدة.',
    'Optimizing international retail logistics networks and automated pricing engines based on real-time market trends.':
      'تحسين شبكات اللوجستيات بالتجزئة الدولية ومحركات التسعير التلقائية بناءً على اتجاهات السوق.',
    'Designing intuitive hospital clinical workflows and patient monitoring systems that augment diagnostics through real-time telemetry.':
      'تصميم مسارات عمل سريرية بديهية للمستشفيات وأنظمة مراقبة المرضى التي تعزز التشخيص عبر القياس الفوري.'
  }
};

const TEMPLATE_NAME_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  es: {
    'temp-1': 'Contacto en frío (General)',
    'temp-2': 'Solicitud de empleo específica',
    'temp-3': 'Red de contactos / Verificación de cultura'
  },
  ar: {
    'temp-1': 'اتصال بارد (عام)',
    'temp-2': 'طلب وظيفة محدد',
    'temp-3': 'التواصل الاجتماعي / التحقق من الثقافة'
  }
};

const TEMPLATE_SUBJECT_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  es: {
    'temp-1': 'Consulta: Oportunidades de empleo en [Company Name] - [Applicant Name]',
    'temp-2': 'Solicitud: [Job Role] - [Applicant Name] - [Company Name]',
    'temp-3': 'Explorando [Company Name]: Consulta de solicitud de empleo - [Applicant Name]'
  },
  ar: {
    'temp-1': 'استفسار: فرص عمل في [Company Name] - [Applicant Name]',
    'temp-2': 'طلب تقديم: [Job Role] - [Applicant Name] - [Company Name]',
    'temp-3': 'استكشاف [Company Name]: استفسار عن طلب وظيفة - [Applicant Name]'
  }
};

const TEMPLATE_BODY_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  es: {
    'temp-1': `Estimado equipo de contratación de [Company Name],

Espero que este mensaje le encuentre bien.

He estado siguiendo el increíble trabajo de [Company Name] en [Company Category], particularmente su enfoque en [Company Focus], y estoy extremadamente impresionado por su misión y dirección tecnológica.

Soy un [Job Role] calificado con experiencia en [Key Skill]. Dado mi trasfondo en el diseño de interfaces altamente escalables y canales de optimización, me encantaría explorar cómo mis habilidades pueden contribuir a sus esfuerzos de ingeniería.

¿Estaría abierto a una breve llamada de introducción de 10 minutos la próxima semana para conversar sobre posibles oportunidades o próximas vacantes en su equipo?

He adjuntado mi portafolio ([Portfolio URL]) y mi currículum para su referencia.

Gracias por su tiempo y consideración, y espero con entusiasmo la oportunidad de conectar.

Atentamente,
[Applicant Name]`,

    'temp-2': `Estimado equipo de adquisición de talento de [Company Name],

Le escribo para expresar mi entusiasta interés en unirme a [Company Name] como [Job Role].

Su dedicación a la innovación dentro del sector de [Company Category] se alinea perfectamente con mis aspiraciones profesionales. Me atraen especialmente sus recientes iniciativas para crear productos fluidos que redefinen la experiencia del usuario.

En mis funciones anteriores, implementé con éxito sistemas utilizando [Key Skill], lo que ayudó a los equipos a resolver cuellos de botella complejos en los flujos de trabajo y escalar el rendimiento. Creo que esta experiencia me convierte en un excelente candidato para aportar valor a [Company Name] desde el primer día.

Puede obtener más información sobre mi formación técnica y ver mis casos de estudio en [Portfolio URL].

Gracias por revisar mi solicitud. Espero tener la posibilidad de conversar sobre cómo mis habilidades técnicas y mi mentalidad centrada en la cultura se alinean con los objetivos inmediatos de su equipo.

Atentamente,
[Applicant Name]`,

    'temp-3': `Hola,

Espero que esté teniendo una semana productiva.

Me pongo en contacto porque soy un gran admirador del diseño de productos y la cultura de ingeniería de [Company Name]. Como [Job Role], he estado buscando equipos que valoren los patrones de desarrollo rigurosos, los entornos altamente colaborativos y las pilas tecnológicas modernas como [Key Skill].

Actualmente estoy buscando mi próximo puesto y [Company Name] está en la parte superior de mi lista de lugares ideales para trabajar.

Si su agenda lo permite, me encantaría hacer un par de preguntas rápidas sobre cómo es desarrollar en su equipo, qué desafíos técnicos están abordando actualmente y qué cualidades buscan en los nuevos miembros del equipo.

¡Muchas gracias por su tiempo y sus contribuciones a la industria de [Company Category]!

Atentamente,
[Applicant Name]`
  },
  ar: {
    'temp-1': `عزيزي فريق التوظيف في [Company Name]،

أتمنى أن تجدكم هذه الرسالة بأفضل حال.

لقد كنت أتابع عملكم الرائع في [Company Name] في مجال [Company Category]، وخاصة تركيزكم على [Company Focus]، وأنا معجب للغاية برؤيتكم وتوجهكم التكنولوجي.

أنا [Job Role] ماهر ولدي خبرة في [Key Skill]. بالنظر إلى خلفيتي في تصميم واجهات عالية القابلية للتوسع وقنوات التحسين، أود كثيراً استكشاف كيف يمكن لمهاراتي المساهمة في جهودكم الهندسية.

هل أنتم منفتحون على مكالمة تعريفية قصيرة لمدة 10 دقائق الأسبوع المقبل لمناقشة الفرص المحتملة أو الوظائف الشاغرة القادمة في فريقكم؟

لقد أرفقت معرض أعمالي ([Portfolio URL]) وسيرتي الذاتية لرجوعكم إليها.

نشكركم على وقتكم واهتمامكم، وأتطلع بحماس إلى فرصة التواصل معكم.

مع خالص التقدير،
[Applicant Name]`,

    'temp-2': `عزيزي فريق استقطاب المواهب في [Company Name]،

أكتب إليكم للتعبير عن اهتمامي وحماسي للانضمام إلى [Company Name] كـ [Job Role].

إن تفانيكم في الابتكار في قطاع [Company Category] يتماشى تماماً مع طموحاتي المهنية. لقد جذبني بشكل خاص مبادراتكم الأخيرة في إنشاء منتجات سلسة تعيد تعريف تجارب المستخدمين.

في أدواري السابقة، قمت بنجاح بنشر أنظمة تستخدم [Key Skill]، مما ساعد الفرق على حل عقبات سير العمل المعقدة وزيادة الأداء. أعتقد أن هذه الخبرة تجعلني مرشحاً ممتازاً لتقديم قيمة لشركة [Company Name] منذ اليوم الأول.

يمكنكم معرفة المزيد عن خلفيتي التقنية واطلاع على دراسات الحالة الخاصة بي في [Portfolio URL].

نشكركم على مراجعة طلبي. وأتطلع إلى إمكانية مناقشة كيف تتماشى مهاراتي التقنية وعقليتي القائمة على الثقافة أولاً مع الأهداف الفورية لفريقكم.

أطيب التحيات،
[Applicant Name]`,

    'temp-3': `مرحباً،

أتمنى أن تقضي أسبوعاً مثمراً.

أتواصل معك لأنني معجب كبير بتصميم المنتجات وثقافة الهندسة في [Company Name]. بصفتي [Job Role]، كنت أبحث عن فرق تقدر أنماط التطوير الصارمة، والبيئات التعاونية للغاية، والتقنيات الحديثة مثل [Key Skill].

أنا أبحث حالياً عن دوري القادم، وتأتي [Company Name] في مقدمة قائمتي للأماكن المثالية للعمل.

إذا كان جدولك يسمح بذلك، أود طرح بعض الأسئلة السريعة حول طبيعة التطوير في فريقك، وما هي التحديات التقنية التي تواجهونها حالياً، وما هي الصفات التي تبحثون عنها في أعضاء الفريق الجدد.

شكراً جزيلاً لك على وقتك ومساهماتك في قطاع [Company Category]!

بكل ود،
[Applicant Name]`
  }
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('direct_applet_language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('direct_applet_language', language);
    // Set HTML attribute for layout direction and lang
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  const t = (key: string, replacements?: Record<string, string | number>): string => {
    const translations = UI_TRANSLATIONS[language] || UI_TRANSLATIONS['en'];
    let text = translations[key] || UI_TRANSLATIONS['en'][key] || key;

    if (replacements) {
      Object.entries(replacements).forEach(([k, val]) => {
        text = text.replace(new RegExp(`{${k}}`, 'g'), String(val));
      });
    }
    return text;
  };

  const translateCategory = (category: string): string => {
    return CATEGORY_TRANSLATIONS[language]?.[category] || category;
  };

  const translateCompany = (company: Company): Company => {
    if (language === 'en') return company;

    // Localize simple text attributes
    const name = company.name;
    const descMap = COMPANY_DESC_TRANSLATIONS[language];
    const locMap = LOCATION_TRANSLATIONS[language];
    const sizeMap = SIZE_TRANSLATIONS[language];

    const description = descMap?.[name] || descMap?.[company.description] || company.description;
    const category = translateCategory(company.category);
    const location = locMap?.[company.location] || company.location;
    const size = sizeMap?.[company.size] || company.size;

    return {
      ...company,
      category,
      description,
      location,
      size,
    };
  };

  const translateTemplate = (template: ApplicationTemplate): ApplicationTemplate => {
    if (language === 'en') return template;

    const name = TEMPLATE_NAME_TRANSLATIONS[language]?.[template.id] || template.name;
    const subject = TEMPLATE_SUBJECT_TRANSLATIONS[language]?.[template.id] || template.subject;
    const body = TEMPLATE_BODY_TRANSLATIONS[language]?.[template.id] || template.body;

    return {
      ...template,
      id: template.id,
      name,
      subject,
      body,
    };
  };

  const getCompanyFocus = (company: Company): string => {
    const focusMap = COMPANY_FOCUS_TRANSLATIONS[language] || COMPANY_FOCUS_TRANSLATIONS['en'];
    const focus = focusMap[company.id] || focusMap[company.category.toLowerCase()] || focusMap['default'];
    return focus;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        dir,
        t,
        translateCategory,
        translateCompany,
        translateTemplate,
        getCompanyFocus,
      }}
    >
      <div style={{ direction: dir }}>{children}</div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
