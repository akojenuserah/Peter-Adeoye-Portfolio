import type { ContactInfo as ContactInfoType } from "@/lib/types";

type ContactProps = {
  contactInfo: ContactInfoType;
};

export function Contact({ contactInfo }: ContactProps) {
  return (
    <section id="contact" className="pb-4 pt-4">
      <div className="mx-auto flex w-[min(1180px,calc(100%-2rem))] flex-col items-start justify-between gap-6 rounded-[32px] border border-border bg-gradient-to-br from-white/55 to-purple-500/[0.04] p-8 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
            {contactInfo.ctaEyebrow}
          </p>
          <h2 className="mt-5 font-heading text-[clamp(2.2rem,3vw,4rem)] font-bold leading-[0.95] tracking-[-0.07em] text-foreground">
            {contactInfo.ctaHeading}
          </h2>
        </div>
        <a
          href={`mailto:${contactInfo.email}`}
          className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-foreground px-5 py-[0.9rem] font-semibold text-background no-underline shadow-[0_14px_30px_rgba(17,17,17,0.12)] transition-transform hover:-translate-y-px"
        >
          {contactInfo.email}
        </a>
      </div>
    </section>
  );
}
