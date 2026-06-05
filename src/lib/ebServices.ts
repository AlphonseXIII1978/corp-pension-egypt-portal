export type EbServiceCategory =
  | 'Telemedicine'
  | 'Mental Health'
  | 'Preventive'
  | 'Wellness'
  | 'Financial'
  | 'Chronic Care'

export type EbServiceId =
  | 'tele-gp'
  | 'tele-specialist'
  | 'eap-counseling'
  | 'eap-crisis'
  | 'annual-health-check'
  | 'financial-coaching'
  | 'chronic-diabetes'
  | 'fitness-challenge'
  | 'health-helpline'

export interface EbService {
  id: EbServiceId
  category: EbServiceCategory
  name: string
  nameAr: string
  description: string
  icon: string
  copay?: string
  sessionsPerYear?: number
  availability: string
  languages: string[]
  featured?: boolean
  route?: string
}

export interface EbRecommendation {
  serviceId: EbServiceId
  reason: string
}

export interface ConsultSlot {
  id: string
  time: string
  available: boolean
}

export interface ConsultDay {
  date: string
  label: string
  slots: ConsultSlot[]
}

/** Egypt-market EB services — aligned with Bupa ROWI survey & MantraCare offerings */
export const EB_SERVICES: EbService[] = [
  {
    id: 'tele-gp',
    category: 'Telemedicine',
    name: 'GP Tele-consultation',
    nameAr: 'استشارة طبية عن بُعد',
    description: 'Speak with a licensed GP in Arabic or English. Same-day appointments, prescriptions & referrals.',
    icon: '📱',
    copay: 'Free',
    sessionsPerYear: 12,
    availability: '24/7',
    languages: ['Arabic', 'English'],
    featured: true,
    route: '/employee/services/teleconsult',
  },
  {
    id: 'tele-specialist',
    category: 'Telemedicine',
    name: 'Specialist Tele-consultation',
    nameAr: 'استشارة أخصائي',
    description: 'Cardiology, dermatology, paediatrics & more via secure video — ideal for Cairo & remote sites.',
    icon: '👨‍⚕️',
    copay: 'EGP 50',
    sessionsPerYear: 6,
    availability: 'Mon–Sat 8am–8pm',
    languages: ['Arabic', 'English'],
    route: '/employee/services/teleconsult',
  },
  {
    id: 'eap-counseling',
    category: 'Mental Health',
    name: 'EAP Counseling',
    nameAr: 'الدعم النفسي للموظفين',
    description: 'Confidential 1:1 counseling for stress, burnout & work-life balance. Culturally aware therapists.',
    icon: '🧠',
    copay: 'Free',
    sessionsPerYear: 8,
    availability: '24/7 booking',
    languages: ['Arabic', 'English'],
    featured: true,
    route: '/employee/services/eap',
  },
  {
    id: 'eap-crisis',
    category: 'Mental Health',
    name: 'Crisis Support Line',
    nameAr: 'خط الأزمات النفسية',
    description: 'Immediate support for urgent mental health concerns. Anonymous & confidential.',
    icon: '💬',
    copay: 'Free',
    availability: '24/7',
    languages: ['Arabic', 'English'],
    route: '/employee/services/eap',
  },
  {
    id: 'annual-health-check',
    category: 'Preventive',
    name: 'Annual Health Screening',
    nameAr: 'الفحص الصحي السنوي',
    description: 'Biometric screening, blood panel & lifestyle review at partner clinics across Egypt.',
    icon: '🩺',
    copay: 'Free',
    sessionsPerYear: 1,
    availability: 'Partner clinics nationwide',
    languages: ['Arabic', 'English'],
    featured: true,
    route: '/employee/services/health-check',
  },
  {
    id: 'financial-coaching',
    category: 'Financial',
    name: 'Financial Wellness Coaching',
    nameAr: 'التدريب على الصحة المالية',
    description: 'Retirement planning, inflation hedging & savings strategy — complements your pension plan.',
    icon: '💰',
    copay: 'Free',
    sessionsPerYear: 4,
    availability: 'Mon–Fri 9am–6pm',
    languages: ['Arabic', 'English'],
    route: '/employee/services/teleconsult',
  },
  {
    id: 'chronic-diabetes',
    category: 'Chronic Care',
    name: 'Diabetes & Hypertension Program',
    nameAr: 'برنامج السكري وضغط الدم',
    description: 'Remote monitoring, nutrition coaching & medication adherence support.',
    icon: '❤️',
    copay: 'Free',
    availability: 'Ongoing program',
    languages: ['Arabic', 'English'],
    route: '/employee/services/teleconsult',
  },
  {
    id: 'fitness-challenge',
    category: 'Wellness',
    name: 'Steps & Fitness Challenge',
    nameAr: 'تحدي اللياقة البدنية',
    description: 'Team step challenges with rewards. Boost engagement & reduce absenteeism.',
    icon: '🏃',
    copay: 'Free',
    availability: 'Monthly challenges',
    languages: ['Arabic', 'English'],
  },
  {
    id: 'health-helpline',
    category: 'Telemedicine',
    name: '24/7 Health Helpline',
    nameAr: 'الخط الساخن الصحي',
    description: 'Nurse triage & care navigation — know where to go before visiting a clinic.',
    icon: '☎️',
    copay: 'Free',
    availability: '24/7',
    languages: ['Arabic', 'English'],
  },
]

export const EB_CATEGORIES: Array<EbServiceCategory | 'All'> = [
  'All',
  'Telemedicine',
  'Mental Health',
  'Preventive',
  'Financial',
  'Wellness',
  'Chronic Care',
]

export const EB_RECOMMENDATIONS: EbRecommendation[] = [
  {
    serviceId: 'tele-gp',
    reason: 'Inflation & stress — 86% of Egyptian employees value wellbeing benefits when choosing employers.',
  },
  {
    serviceId: 'eap-counseling',
    reason: 'Work-life balance is a top priority; EAP reduces burnout and absenteeism.',
  },
  {
    serviceId: 'annual-health-check',
    reason: '75% of employees rank improved health coverage & screenings as their #1 perk.',
  },
]

export const TELECONSULT_TYPES = [
  { id: 'gp', label: 'General Physician', duration: '20 min', icon: '🩺' },
  { id: 'specialist', label: 'Specialist', duration: '30 min', icon: '👨‍⚕️' },
  { id: 'financial', label: 'Financial Coach', duration: '45 min', icon: '💰' },
  { id: 'nutrition', label: 'Nutritionist', duration: '30 min', icon: '🥗' },
] as const

export const CONSULT_DAYS: ConsultDay[] = [
  {
    date: '2026-06-06',
    label: 'Today',
    slots: [
      { id: 's1', time: '14:00', available: true },
      { id: 's2', time: '15:30', available: true },
      { id: 's3', time: '17:00', available: false },
      { id: 's4', time: '18:30', available: true },
    ],
  },
  {
    date: '2026-06-07',
    label: 'Sun',
    slots: [
      { id: 's5', time: '09:00', available: true },
      { id: 's6', time: '11:00', available: true },
      { id: 's7', time: '14:00', available: true },
    ],
  },
  {
    date: '2026-06-08',
    label: 'Mon',
    slots: [
      { id: 's8', time: '10:00', available: true },
      { id: 's9', time: '13:00', available: true },
      { id: 's10', time: '16:00', available: true },
    ],
  },
]

export const HEALTH_CHECK_LOCATIONS = [
  { id: 'cairo-nasr', name: 'Cairo — Nasr City', address: 'Abbas El Akkad St.', nextSlot: 'Jun 12, 9:00 AM' },
  { id: 'alex-smouha', name: 'Alexandria — Smouha', address: 'Fouad St.', nextSlot: 'Jun 14, 10:30 AM' },
  { id: 'giza-dokki', name: 'Giza — Dokki', address: 'Tahrir St.', nextSlot: 'Jun 15, 8:30 AM' },
]

export const EAP_TOPICS = [
  { id: 'stress', label: 'Work stress', icon: '😓' },
  { id: 'anxiety', label: 'Anxiety', icon: '😰' },
  { id: 'burnout', label: 'Burnout', icon: '🔥' },
  { id: 'family', label: 'Family issues', icon: '👨‍👩‍👧' },
  { id: 'financial', label: 'Financial worry', icon: '💸' },
  { id: 'grief', label: 'Grief & loss', icon: '🕊️' },
]

export function getEbService(id: EbServiceId): EbService | undefined {
  return EB_SERVICES.find((s) => s.id === id)
}

export function getFeaturedEbServices(): EbService[] {
  return EB_SERVICES.filter((s) => s.featured)
}
