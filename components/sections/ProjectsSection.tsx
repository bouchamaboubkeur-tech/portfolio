import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectsSection() {
  const displayedProjects = featuredProjects.slice(0, 4);

  return (
    <section
      id="projects"
      aria-label="Professional Projects"
      className="border-t border-border py-12 sm:py-15"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Work &amp; Experience
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
          >
            <span>View all projects</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background border border-foreground transition-colors group-hover:bg-background group-hover:text-foreground group-hover:border-border">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:scale-115 group-hover:-rotate-6" />
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
