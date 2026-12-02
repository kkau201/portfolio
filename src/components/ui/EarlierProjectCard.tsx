import type { EarlierProject } from "@/types/portfolio";
import { ProjectCardFooter } from "@/components/ui/ProjectCardFooter";
import { ProjectCardMedia } from "@/components/ui/ProjectCardMedia";
import { ProjectCardMeta } from "@/components/ui/ProjectCardMeta";
import { resolveProjectLinks } from "@/lib/projectCard";

interface EarlierProjectCardProps {
  project: EarlierProject;
}

export function EarlierProjectCard({ project }: EarlierProjectCardProps) {
  const links = resolveProjectLinks(project);

  return (
    <li className="rounded-[20px] border-4 border-lime p-3 sm:p-4">
      <div className="grid gap-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-stretch sm:gap-4">
        <ProjectCardMedia
          src={project.img}
          alt={project.imgAlt}
          sizes="200px"
          className="h-[160px] sm:h-full sm:min-h-[160px]"
        />
        <div className="flex h-full min-w-0 flex-col items-start sm:py-1">
          <ProjectCardMeta kicker={project.kicker} year={project.year} status={project.status} />
          <h3 className="mt-2 font-display text-[22px] font-normal leading-none text-blueberry">
            {project.title}
          </h3>
          <p className="mt-2 text-[15px] leading-6 text-blueberry">{project.desc}</p>
          <ProjectCardFooter tags={project.tags} links={links} pushBottom="sm" />
        </div>
      </div>
    </li>
  );
}
