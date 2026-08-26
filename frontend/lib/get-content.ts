import type {
  Award,
  Certification,
  ContactInfo,
  Experience,
  HeroAbout,
  Project,
  Publication,
  SkillGroup,
} from "@/lib/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

const EMPTY_HERO_ABOUT: HeroAbout = {
  eyebrow: "",
  heroTitle: "",
  heroLede: "",
  heroImages: [],
  aboutHeading: "",
  aboutParagraphs: [],
  stats: [],
};

const EMPTY_CONTACT_INFO: ContactInfo = {
  email: "",
  linkedin: "",
  ctaEyebrow: "",
  ctaHeading: "",
};

/**
 * Fetches a single content endpoint for the public site. Always uses
 * `no-store` so admin edits show up immediately on refresh, and never
 * throws — a failed/unreachable backend degrades to the given fallback so
 * one broken section doesn't take down the whole page.
 */
async function fetchContent<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { cache: "no-store" });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch (err) {
    // Next throws this internally while probing whether a route can be
    // statically prerendered — it's an expected control-flow signal (the
    // route correctly ends up rendered dynamically), not a real fetch
    // failure, so let it propagate instead of logging/swallowing it.
    if (err && typeof err === "object" && "digest" in err && err.digest === "DYNAMIC_SERVER_USAGE") {
      throw err;
    }
    console.error(`Failed to fetch ${path}:`, err);
    return fallback;
  }
}

export type SiteContent = {
  heroAbout: HeroAbout;
  contactInfo: ContactInfo;
  projects: Project[];
  skillGroups: SkillGroup[];
  experience: Experience[];
  awards: Award[];
  certifications: Certification[];
  publications: Publication[];
};

export async function getSiteContent(): Promise<SiteContent> {
  const [
    heroAbout,
    contactInfo,
    projects,
    skillGroups,
    experience,
    awards,
    certifications,
    publications,
  ] = await Promise.all([
    fetchContent<HeroAbout>("/content/hero-about", EMPTY_HERO_ABOUT),
    fetchContent<ContactInfo>("/content/contact-info", EMPTY_CONTACT_INFO),
    fetchContent<Project[]>("/content/projects", []),
    fetchContent<SkillGroup[]>("/content/skill-groups", []),
    fetchContent<Experience[]>("/content/experience", []),
    fetchContent<Award[]>("/content/awards", []),
    fetchContent<Certification[]>("/content/certifications", []),
    fetchContent<Publication[]>("/content/publications", []),
  ]);

  return {
    heroAbout,
    contactInfo,
    projects,
    skillGroups,
    experience,
    awards,
    certifications,
    publications,
  };
}
