import type { ContactInfo } from "@/lib/types";

type FooterProps = {
  contactInfo: ContactInfo;
};

export function Footer({ contactInfo }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-6 pb-10">
      <div className="mx-auto flex w-[min(1180px,calc(100%-2rem))] flex-col items-start justify-between gap-4 text-muted sm:flex-row sm:items-center">
        <p>© {year} Peter Adeoye</p>
        <div className="flex gap-4">
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted no-underline transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="text-muted no-underline transition-colors hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
