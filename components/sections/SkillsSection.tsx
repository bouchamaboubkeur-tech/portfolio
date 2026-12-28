import Image from "next/image";
import { skills } from "@/data/skills";

export default function SkillsSection() {
  const groups = Array.from(new Set(skills.map(skill => skill.category)));
  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-6">
      <div className="border-t py-14">
        <h2 className="mb-8 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Technical Skills</h2>
        <dl className="space-y-6">
          {groups.map(category => (
            <div key={category} className="grid items-center gap-3 md:grid-cols-[14rem_1fr]">
              <dt className="font-medium">{category}</dt>
              <dd className="flex flex-wrap gap-2">
                {skills.filter(skill => skill.category === category).map(skill => (
                  <span key={skill.name} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                    <Image src={skill.logoPath} alt="" width={18} height={18} unoptimized className="size-5 object-contain grayscale"/>
                    {skill.name}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
