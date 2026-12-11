export type Language = 'en' | 'fr';
export type Theme = 'dark' | 'light';
export type ProjectKind = 'academic' | 'stage' | 'pfa' | 'professional' | 'personal' | 'unverified';

export interface LocalizedText {
  readonly en: string;
  readonly fr: string;
}

export interface Experience {
  readonly id: string;
  readonly organization: string;
  readonly location: string;
  readonly role: LocalizedText;
  readonly period: LocalizedText;
  readonly context: LocalizedText;
  readonly contributions: readonly LocalizedText[];
  readonly technologies: readonly string[];
  /** Optional visual under `public/images/experience/<id>.{webp,jpg,png}`. */
  readonly image?: string;
}

export interface Project {
  readonly slug: string;
  readonly name: string;
  readonly kind: ProjectKind;
  readonly summary: LocalizedText;
  readonly introduction: LocalizedText;
  readonly problem: LocalizedText;
  readonly solution: LocalizedText;
  readonly architecture: LocalizedText;
  readonly functionalities: readonly LocalizedText[];
  readonly challenges: readonly LocalizedText[];
  readonly technologies: readonly string[];
  readonly screenshots: readonly string[];
  /** Supporting documents (report covers, internship certificates…). */
  readonly documents?: readonly string[];
  readonly githubUrl?: string;
  readonly demoUrl?: string;
  readonly verificationPending: boolean;
}

export interface SkillCategory {
  readonly id: string;
  readonly label: LocalizedText;
  readonly skills: readonly string[];
}

export interface Education {
  readonly school: string;
  readonly degree: LocalizedText;
  readonly period: string;
}

export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

/** sent: EmailJS delivered it · opened-mail: mail client opened · error: failed. */
export type ContactStatus = 'sent' | 'opened-mail' | 'error';

export interface ContactResult {
  readonly status: ContactStatus;
  /** Already localized with the active language at send time. */
  readonly message: string;
}
