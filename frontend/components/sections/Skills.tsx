import type { SkillGroup } from "@/lib/types";

type SkillsProps = {
  skillGroups: SkillGroup[];
};

export function Skills({ skillGroups }: SkillsProps) {
  return (
    <section id="skills" className="py-11">
      <div className="mx-auto mb-5 w-[min(1180px,calc(100%-2rem))]">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white/45 px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#2d2d2d] before:h-[0.55rem] before:w-[0.55rem] before:rounded-full before:bg-accent-green before:shadow-[0_0_0_5px_rgba(60,204,115,0.12)]">
          Skills
        </p>
      </div>

      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] grid-cols-1 items-stretch gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <article
            key={group._id}
            className="min-h-[280px] rounded-3xl border border-black/[0.08] bg-[#bedcec]/70 p-6"
          >
            <h3 className="mb-5 font-heading text-[clamp(1.8rem,1.8vw,2.3rem)] font-bold tracking-[-0.06em] text-foreground">
              {group.title}
            </h3>
            <ul className="grid list-disc gap-3 pl-5 leading-[1.7] text-muted">
              {group.bullets.map((bullet, i) => (
                <li key={i} className="text-[1.02rem]">
                  <strong>{bullet.label}:</strong> {bullet.detail}
                </li>
              ))}
            </ul>

            {group.softSkills.length > 0 ? (
              <div className="mt-6 border-t border-black/[0.08] pt-4">
                <h4 className="mb-3 font-heading text-[1.35rem] tracking-[-0.04em] text-foreground">
                  Soft Skills
                </h4>
                <ul className="grid list-disc gap-3 pl-5 leading-[1.7] text-muted">
                  {group.softSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
