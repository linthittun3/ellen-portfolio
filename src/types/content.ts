/**
 * Shared content types.
 * All copy lives in `src/data/*` and every image path lives in `src/data/images.ts`.
 */

export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'education'
  | 'projects'
  | 'volunteering'
  | 'awards'
  | 'certifications'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface ImageAsset {
  /** Public path, e.g. `/images/profile/profile.jpg` */
  src: string;
  alt: string;
  /** True when the file is designed placeholder art awaiting the final asset. */
  placeholder?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'linkedin' | 'mail';
  external?: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

export interface CredentialRef {
  label: string;
  image: ImageAsset;
}

export interface ExperiencePosition {
  title: string;
  employmentType: string;
  period: string;
  duration?: string;
  location: string;
  description?: string;
  highlights?: string[];
  credential?: CredentialRef;
}

export interface ExperienceOrg {
  id: string;
  organization: string;
  logo: ImageAsset;
  positions: ExperiencePosition[];
}

export interface Education {
  institution: string;
  college: string;
  degree: string;
  major: string;
  period: string;
  gpa: string;
  gpaScale: string;
  location: string;
  logo: ImageAsset;
}

export interface Project {
  id: string;
  title: string;
  /** Optional programme / event name shown as a secondary line. */
  context?: string;
  category: string;
  period: string;
  associated: string;
  description: string;
  skills: string[];
  image: ImageAsset;
}

export type VolunteeringCategory =
  | 'Social Services'
  | 'Education'
  | 'Science and Technology';

export interface VolunteeringItem {
  id: string;
  organization: string;
  role: string;
  /** Optional second line for long role titles (e.g. event name). */
  roleContext?: string;
  period: string;
  category: VolunteeringCategory;
  description: string;
  associated: string[];
  logo: ImageAsset;
  featured?: boolean;
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  associatedCredential: string;
  image: ImageAsset;
}

export interface Certification {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  /** Monogram shown beside the issuer name. */
  issuerMark: string;
  category: string;
  issued: string;
  expires?: string;
  expired?: boolean;
  credentialId?: string;
  /** Only set when a verified credential URL is available. */
  credentialUrl?: string;
  skills?: string[];
  description?: string;
  associatedDocument?: string;
  image: ImageAsset;
}

export interface LightboxItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}
