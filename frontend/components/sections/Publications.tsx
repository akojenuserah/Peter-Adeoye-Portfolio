import type { Publication } from "@/lib/types";

type PublicationsProps = {
  publications: Publication[];
};

export function Publications({ publications }: PublicationsProps) {
  return (
    <section id="publications" className="py-11">
      <div className="mx-auto mb-8 w-[min(1180px,calc(100%-2rem))]">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
          Publications
        </p>
        <h2 className="mt-5 font-heading text-[clamp(2.2rem,3vw,4rem)] font-bold leading-[0.95] tracking-[-0.07em] text-foreground">
          Research and writing in renewable energy, sustainability, and solar deployment.
        </h2>
      </div>

      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] grid-cols-1 gap-5 md:grid-cols-3">
        {publications.map((pub) => (
          <article
            key={pub._id}
            className="flex min-h-[220px] flex-col justify-between rounded-3xl border border-border bg-white/45 p-6"
          >
            <div>
              <p className="text-[0.76rem] uppercase tracking-[0.1em] text-muted">
                {pub.type} · {pub.date}
              </p>
              <h3 className="my-4 font-heading text-[1.65rem] tracking-[-0.05em] text-foreground">
                {pub.title}
              </h3>
              <p className="mb-4 text-[0.85rem] leading-[1.6] text-muted">{pub.meta}</p>
            </div>
            <a
              href={pub.link}
              target="_blank"
              rel="noreferrer"
              className="text-[0.92rem] text-muted no-underline transition-colors hover:text-foreground"
            >
              Read publication
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
