import type { Award } from "@/lib/types";

type AwardsProps = {
  awards: Award[];
};

export function Awards({ awards }: AwardsProps) {
  return (
    <section id="awards" className="py-11">
      <div className="mx-auto mb-8 w-[min(1180px,calc(100%-2rem))]">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
          Awards
        </p>
        <h2 className="mt-5 font-heading text-[clamp(2.2rem,3vw,4rem)] font-bold leading-[0.95] tracking-[-0.07em] text-foreground">
          Recognition for technical excellence and sustainable impact.
        </h2>
      </div>

      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] grid-cols-1 gap-5 md:grid-cols-3">
        {awards.map((award) => (
          <article
            key={award._id}
            className="overflow-hidden rounded-3xl border border-border bg-white/50"
          >
            <img
              src={award.image.url}
              alt={award.image.alt}
              className="h-[220px] w-full border-b border-border object-cover"
            />
            <div className="px-5 pb-6 pt-5">
              <span className="mb-3 inline-block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted">
                {award.date}
              </span>
              <h3 className="mb-3 font-heading text-[clamp(1.5rem,1.7vw,2rem)] tracking-[-0.05em] text-foreground">
                {award.title}
              </h3>
              <p className="leading-[1.7] text-muted">{award.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
