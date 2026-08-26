import type { HeroAbout } from "@/lib/types";

type AboutProps = {
  heroAbout: HeroAbout;
};

export function About({ heroAbout }: AboutProps) {
  return (
    <section id="about" className="py-11">
      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] grid-cols-1 items-start gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
            About
          </p>
          <h2 className="mt-5 font-heading text-[clamp(2.2rem,3vw,4rem)] font-bold leading-[0.95] tracking-[-0.07em] text-foreground">
            {heroAbout.aboutHeading}
          </h2>
        </div>
        <div className="grid gap-4">
          {heroAbout.aboutParagraphs.map((paragraph, i) => (
            <p key={i} className="text-[1.03rem] text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div
        aria-label="Key stats"
        className="mx-auto mt-12 grid w-[min(1180px,calc(100%-2rem))] grid-cols-2 gap-4 md:grid-cols-4"
      >
        {heroAbout.stats.map((stat) => (
          <article
            key={stat.label}
            className="flex min-h-[150px] flex-col rounded-[20px] border border-border bg-white/50 p-6"
          >
            <strong className="mb-3 font-heading text-[clamp(2.2rem,2vw,2.8rem)] tracking-[-0.06em] text-foreground">
              {stat.value}
            </strong>
            <span className="text-muted">{stat.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
