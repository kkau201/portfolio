import { earlierProjects, featuredProjects } from "@/data/portfolioData";
import { EarlierProjectCard } from "@/components/ui/EarlierProjectCard";
import { FeaturedProjectCard } from "@/components/ui/FeaturedProjectCard";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="page-wrap py-12 md:py-16"
    >
      <h2 id="projects-heading" className="section-title text-left text-tangerine">
        Projects
      </h2>
      <div className="mt-5 space-y-6">
        {featuredProjects.map((project) => (
          <FeaturedProjectCard
            key={project.title}
            project={project}
            href={project.href}
          />
        ))}
      </div>
      <ul className="mt-5 grid gap-4">
        {earlierProjects.map((project) => (
          <EarlierProjectCard key={project.title} project={project} />
        ))}
      </ul>
    </section>
  );
}
