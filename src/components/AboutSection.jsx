import Section from "./ui/Section";
import Image from "next/image";
import Reveal from "./ui/Reveal";
import { about, skills } from "@/data/site";

export default function AboutSection() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink/85">
          {about.map((p, i) => (
            <Reveal as="p" key={p} from="left" delay={i * 80}>
              {p}
            </Reveal>
          ))}
        </div>

        <div className="space-y-8">
          {skills.map((group) => (
            <Reveal key={group.group} from="fade">
              <h3 className="text-sm font-semibold text-rust">{group.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3 text-sm text-ink/90">
                {group.items.map((t) => (
                  <li key={t.name} className="inline-flex items-center gap-2">
                    {t.logo && <Image src={t.logo} alt="" width={16} height={16} className="logo-mono size-4 object-contain" />}
                    {t.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
