// Field-config schemas that drive the generic AdminEntityManager and
// SingletonEditor components. Adding a new admin-managed content type is a
// matter of adding one config object here — no new page/form code needed.

export type BaseField = {
  name: string;
  label: string;
  required?: boolean;
};

export type TextField = BaseField & { type: "text" };
export type TextareaField = BaseField & { type: "textarea" };
export type StringArrayField = BaseField & { type: "string[]"; itemLabel?: string };
export type ImageField = BaseField & { type: "image" };
export type ImageArrayField = BaseField & { type: "image[]" };
/** Array of small two-key objects, e.g. {label, detail} bullets or {value, label} stats. */
export type PairArrayField = BaseField & {
  type: "pair[]";
  keys: [string, string];
  keyLabels: [string, string];
};

export type FieldConfig =
  | TextField
  | TextareaField
  | StringArrayField
  | ImageField
  | ImageArrayField
  | PairArrayField;

export type EntityConfig = {
  /** Path under /content, e.g. "projects" -> /content/projects */
  entityPath: string;
  title: string;
  fields: FieldConfig[];
  /** Field names shown as table columns for list entities (defaults to first 2 text-like fields). */
  columns?: string[];
};

export const projectsConfig: EntityConfig = {
  entityPath: "projects",
  title: "Projects",
  columns: ["title", "company", "dateRange"],
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "company", label: "Company", type: "text", required: true },
    { name: "dateRange", label: "Date range", type: "text", required: true },
    { name: "tag", label: "Tag", type: "text", required: true },
    { name: "preview", label: "Preview", type: "textarea", required: true },
    { name: "tools", label: "Tools", type: "text" },
    { name: "technologies", label: "Technologies", type: "text" },
    {
      name: "fullDescription",
      label: "Full description (paragraphs)",
      type: "string[]",
      itemLabel: "Paragraph",
    },
    { name: "images", label: "Images", type: "image[]" },
  ],
};

export const skillGroupsConfig: EntityConfig = {
  entityPath: "skill-groups",
  title: "Skill groups",
  columns: ["title"],
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    {
      name: "bullets",
      label: "Bullets",
      type: "pair[]",
      keys: ["label", "detail"],
      keyLabels: ["Label", "Detail"],
    },
    { name: "softSkills", label: "Soft skills", type: "string[]", itemLabel: "Skill" },
  ],
};

export const experienceConfig: EntityConfig = {
  entityPath: "experience",
  title: "Experience",
  columns: ["role", "company", "dateRange"],
  fields: [
    { name: "dateRange", label: "Date range", type: "text", required: true },
    { name: "company", label: "Company", type: "text", required: true },
    { name: "role", label: "Role", type: "text", required: true },
    { name: "bullets", label: "Bullets", type: "string[]", itemLabel: "Bullet" },
  ],
};

export const awardsConfig: EntityConfig = {
  entityPath: "awards",
  title: "Awards",
  columns: ["title", "date"],
  fields: [
    { name: "date", label: "Date", type: "text", required: true },
    { name: "title", label: "Title", type: "text", required: true },
    { name: "description", label: "Description", type: "textarea", required: true },
    { name: "image", label: "Image", type: "image" },
  ],
};

export const certificationsConfig: EntityConfig = {
  entityPath: "certifications",
  title: "Certifications",
  columns: ["title", "issuer", "issuedDate"],
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "issuedDate", label: "Issued date", type: "text", required: true },
    { name: "issuer", label: "Issuer", type: "text", required: true },
    { name: "image", label: "Image", type: "image" },
  ],
};

export const publicationsConfig: EntityConfig = {
  entityPath: "publications",
  title: "Publications",
  columns: ["title", "type", "date"],
  fields: [
    { name: "type", label: "Type", type: "text", required: true },
    { name: "date", label: "Date", type: "text", required: true },
    { name: "title", label: "Title", type: "text", required: true },
    { name: "meta", label: "Meta", type: "text" },
    { name: "link", label: "Link", type: "text", required: true },
  ],
};

export const heroAboutConfig: EntityConfig = {
  entityPath: "hero-about",
  title: "Hero & About",
  fields: [
    { name: "eyebrow", label: "Eyebrow", type: "text", required: true },
    { name: "heroTitle", label: "Hero title", type: "textarea", required: true },
    { name: "heroLede", label: "Hero lede", type: "textarea", required: true },
    { name: "heroImages", label: "Hero images", type: "image[]" },
    { name: "aboutHeading", label: "About heading", type: "textarea", required: true },
    {
      name: "aboutParagraphs",
      label: "About paragraphs",
      type: "string[]",
      itemLabel: "Paragraph",
    },
    {
      name: "stats",
      label: "Stats",
      type: "pair[]",
      keys: ["value", "label"],
      keyLabels: ["Value", "Label"],
    },
  ],
};

export const contactInfoConfig: EntityConfig = {
  entityPath: "contact-info",
  title: "Contact info",
  fields: [
    { name: "email", label: "Email", type: "text", required: true },
    { name: "linkedin", label: "LinkedIn URL", type: "text", required: true },
    { name: "ctaEyebrow", label: "CTA eyebrow", type: "text", required: true },
    { name: "ctaHeading", label: "CTA heading", type: "textarea", required: true },
  ],
};

export const listEntityConfigs = [
  projectsConfig,
  skillGroupsConfig,
  experienceConfig,
  awardsConfig,
  certificationsConfig,
  publicationsConfig,
];

export const singletonEntityConfigs = [heroAboutConfig, contactInfoConfig];
