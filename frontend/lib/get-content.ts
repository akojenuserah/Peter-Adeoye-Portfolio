import staticContent from "@/lib/site-content.json";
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

const SITE_CONTENT: SiteContent = staticContent;

export async function getSiteContent(): Promise<SiteContent> {
  return SITE_CONTENT;
}
