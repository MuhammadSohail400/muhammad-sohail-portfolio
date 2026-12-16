import { getPublicAssetPath } from '@/lib/assets';

/**
 * Verified credentials transcribed from certificate files supplied by
 * Muhammad Sohail. Keep the original files under public/certificates/.
 *
 * Add future credentials here only after confirming their details.
 */
export type CertificationCategory =
  | 'Artificial Intelligence'
  | 'Full-Stack Development'
  | 'Web Development'
  | 'Programming'
  | 'Cloud & DevOps'
  | 'Professional Development';

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  issuedOn?: string;
  credentialId?: string;
  credentialUrl?: string;
  assetPath?: string;
  assetType?: 'image' | 'pdf';
  category: CertificationCategory;
  tags: string[];
};

export type ProfessionalMilestone = {
  id: string;
  title: string;
  organization: string;
  date?: string;
  description: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    id: 'saylor-intro-modern-database-systems',
    title: 'Introduction to Modern Database Systems',
    issuer: 'Saylor University',
    issuedOn: 'June 25, 2026',
    credentialId: '8750648388MS',
    assetPath: getPublicAssetPath('/certificates/introduction-modern-database-systems.png'),
    assetType: 'image',
    category: 'Programming',
    tags: ['Database Management System (DBMS)'],
  },
  {
    id: 'nexusberry-mern-stack',
    title: 'MERN Stack: The Complete Full-Stack Web Development Course',
    issuer: 'Nexusberry Training and Solutions',
    issuedOn: 'August 12, 2026',
    credentialId: 'NB-CERT-20260812-ZPS88',
    assetPath: getPublicAssetPath('/certificates/mern-stack-completion.png'),
    assetType: 'image',
    category: 'Full-Stack Development',
    tags: ['MERN Stack', 'Full-Stack Development'],
  },
  {
    id: 'digiskills-communication-soft-skills',
    title: 'Communication and Soft Skills',
    issuer: 'DigiSkills Training Program',
    issuedOn: 'October 24, 2024',
    credentialId: 'FV5AS4GMK',
    credentialUrl: 'https://digiskills.pk/verify',
    assetPath: getPublicAssetPath('/certificates/digiskills-communication-soft-skills.pdf'),
    assetType: 'pdf',
    category: 'Professional Development',
    tags: ['Communication', 'Soft Skills'],
  },
  {
    id: 'digiskills-graphic-design',
    title: 'Graphic Design',
    issuer: 'DigiSkills Training Program',
    issuedOn: 'July 25, 2024',
    credentialId: 'R2K6U29MK',
    credentialUrl: 'https://digiskills.pk/verify',
    assetPath: getPublicAssetPath('/certificates/digiskills-graphic-design.pdf'),
    assetType: 'pdf',
    category: 'Professional Development',
    tags: ['Graphic Design', 'Visual Design'],
  },
  {
    id: 'digiskills-digital-literacy',
    title: 'Digital Literacy',
    issuer: 'DigiSkills Training Program',
    issuedOn: 'October 24, 2024',
    credentialId: 'SXCF7HEMK',
    credentialUrl: 'https://digiskills.pk/verify',
    assetPath: getPublicAssetPath('/certificates/digiskills-digital-literacy.pdf'),
    assetType: 'pdf',
    category: 'Professional Development',
    tags: ['Digital Literacy'],
  },
];

// The MSN Academy × Novik Edge internship completion letter belongs under
// Experience, not in the technical certification collection.
export const professionalMilestones: ProfessionalMilestone[] = [];
