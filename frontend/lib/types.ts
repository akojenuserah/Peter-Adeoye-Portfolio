// Types matching the backend API contract exactly.

export type ImageRef = {
  url: string;
  publicId: string;
  alt: string;
};

export type Project = {
  _id: string;
  title: string;
  company: string;
  dateRange: string;
  tag: string;
  preview: string;
  tools: string;
  technologies: string;
  fullDescription: string[];
  images: ImageRef[];
  order: number;
};

export type SkillBullet = {
  label: string;
  detail: string;
};

export type SkillGroup = {
  _id: string;
  title: string;
  bullets: SkillBullet[];
  softSkills: string[];
  order: number;
};

export type Experience = {
  _id: string;
  dateRange: string;
  company: string;
  role: string;
  bullets: string[];
  order: number;
};

export type Award = {
  _id: string;
  date: string;
  title: string;
  description: string;
  image: ImageRef;
  order: number;
};

export type Certification = {
  _id: string;
  title: string;
  issuedDate: string;
  issuer: string;
  image: ImageRef;
  order: number;
};

export type Publication = {
  _id: string;
  type: string;
  date: string;
  title: string;
  meta: string;
  link: string;
  order: number;
};

export type Stat = {
  value: string;
  label: string;
};

export type HeroAbout = {
  eyebrow: string;
  heroTitle: string;
  heroLede: string;
  heroImages: ImageRef[];
  aboutHeading: string;
  aboutParagraphs: string[];
  stats: Stat[];
};

export type ContactInfo = {
  email: string;
  linkedin: string;
  ctaEyebrow: string;
  ctaHeading: string;
};

export type WithId = { _id: string };
