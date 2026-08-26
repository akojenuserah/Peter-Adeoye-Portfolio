import { About } from "@/components/sections/About";
import { Awards } from "@/components/sections/Awards";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Publications } from "@/components/sections/Publications";
import { Skills } from "@/components/sections/Skills";
import { Reveal } from "@/components/motion/Reveal";
import { getSiteContent } from "@/lib/get-content";

export default async function Home() {
  const content = await getSiteContent();

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero heroAbout={content.heroAbout} contactInfo={content.contactInfo} />
        <Reveal>
          <About heroAbout={content.heroAbout} />
        </Reveal>
        <Reveal>
          <Projects projects={content.projects} />
        </Reveal>
        <Reveal>
          <Skills skillGroups={content.skillGroups} />
        </Reveal>
        <Reveal>
          <Experience experience={content.experience} />
        </Reveal>
        <Reveal>
          <Awards awards={content.awards} />
        </Reveal>
        <Reveal>
          <Publications publications={content.publications} />
        </Reveal>
        <Reveal>
          <Certifications certifications={content.certifications} />
        </Reveal>
        <Reveal>
          <Contact contactInfo={content.contactInfo} />
        </Reveal>
      </main>
      <Footer contactInfo={content.contactInfo} />
    </div>
  );
}
