import type { Experience as ExperienceEntry } from "@/lib/types";

type ExperienceProps = {
  experience: ExperienceEntry[];
};

export function Experience({ experience }: ExperienceProps) {
  return (
    <section id="experience" className="py-11">
      <div className="mx-auto mb-8 w-[min(1180px,calc(100%-2rem))]">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
          Experience
        </p>
        <h2 className="mt-5 font-heading text-[clamp(2.2rem,3vw,4rem)] font-bold leading-[0.95] tracking-[-0.07em] text-foreground">
          Career history and delivery across renewable energy projects.
        </h2>
      </div>

      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] gap-5">
        {experience.map((item) => (
          <article
            key={item._id}
            className="grid gap-3.5 rounded-3xl border border-border bg-white/45 p-6"
          >
            <div className="flex flex-wrap justify-between gap-4 text-[0.8rem] uppercase tracking-[0.08em] text-muted">
              <span>{item.dateRange}</span>
              <span>{item.company}</span>
            </div>
            <h3 className="font-heading text-[clamp(1.8rem,2vw,2.4rem)] tracking-[-0.05em] text-foreground">
              {item.role}
            </h3>
            <ul className="grid list-disc gap-2.5 pl-5 leading-[1.7] text-muted">
              {item.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
