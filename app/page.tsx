import { sections } from "@/config/site";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { GitHub } from "@/components/sections/GitHub";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Workspace } from "@/components/shell/Workspace";

/** Stage 6: every section is real. */
const real: Record<string, React.ReactNode> = {
  home: <Hero />,
  about: <About />,
  skills: <Skills />,
  projects: <Projects />,
  github: <GitHub />,
  experience: <Experience />,
  education: <Education />,
  certifications: <Certifications />,
  contact: <Contact />,
};

export default function Page() {
  return (
    <Workspace>
      {sections.map((s) => (
        <div key={s.id} className="contents">{real[s.id]}</div>
      ))}
    </Workspace>
  );
}
