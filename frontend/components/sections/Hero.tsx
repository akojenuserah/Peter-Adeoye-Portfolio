import type { ContactInfo, HeroAbout } from "@/lib/types";

type HeroProps = {
  heroAbout: HeroAbout;
  contactInfo: ContactInfo;
};

export function Hero({ heroAbout, contactInfo }: HeroProps) {
  const [largeImage, smallImage] = heroAbout.heroImages;

  return (
    <section id="top" className="pt-16 pb-11">
      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] grid-cols-1 items-end gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
            {heroAbout.eyebrow}
          </p>

          <h1 className="mt-5 max-w-[750px] font-heading text-[clamp(2.6rem,5vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.07em] text-foreground">
            {heroAbout.heroTitle}
          </h1>

          <p className="mt-6 max-w-[640px] text-[1.08rem] text-muted">
            {heroAbout.heroLede}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-foreground px-5 py-[0.9rem] font-semibold text-background no-underline shadow-[0_14px_30px_rgba(17,17,17,0.12)] transition-transform hover:-translate-y-px"
            >
              View projects
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-border bg-white/35 px-5 py-[0.9rem] font-semibold text-foreground no-underline transition-transform hover:-translate-y-px"
            >
              About me
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-5 list-none">
            <li>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-soft no-underline transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contactInfo.email}`}
                className="font-semibold text-soft no-underline transition-colors hover:text-foreground"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href="#certifications"
                className="font-semibold text-soft no-underline transition-colors hover:text-foreground"
              >
                Certifications
              </a>
            </li>
          </ul>
        </div>

        <aside aria-label="Photo showcase" className="relative flex min-h-[420px] items-stretch md:min-h-[520px]">
          <div className="relative min-h-[420px] w-full overflow-hidden rounded-[30px] border border-black/[0.08] bg-gradient-to-b from-white/40 to-[#f6f0e9]/85 shadow-[0_25px_60px_rgba(17,17,17,0.08)] md:min-h-[520px]">
            {largeImage ? (
              <figure className="absolute left-1/2 top-[8%] h-[74%] w-[78%] -translate-x-1/2 overflow-hidden rounded-3xl border border-black/10 bg-[#dcd7d0] shadow-[0_18px_40px_rgba(17,17,17,0.12)]">
                <img src={largeImage.url} alt={largeImage.alt} className="h-full w-full object-cover" />
              </figure>
            ) : null}
            {smallImage ? (
              <figure className="absolute bottom-[9%] right-[6%] h-[34%] w-1/2 overflow-hidden rounded-3xl border border-black/10 bg-[#dcd7d0] shadow-[0_18px_40px_rgba(17,17,17,0.12)]">
                <img src={smallImage.url} alt={smallImage.alt} className="h-full w-full object-cover" />
              </figure>
            ) : null}
            <div className="absolute bottom-8 left-8 inline-flex items-center gap-3 rounded-full border border-black/[0.08] bg-white/90 px-4 py-3 text-[0.82rem] font-semibold text-foreground">
              <span className="h-[0.62rem] w-[0.62rem] rounded-full bg-accent-green shadow-[0_0_0_5px_rgba(60,204,115,0.12)]" />
              <span>Pictures</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
