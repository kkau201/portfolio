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
    <li className="rounded-[20px] border-4 border-lime p-4 sm:p-5">
      <div className="grid gap-4 sm:grid-cols-[240px_minmax(0,1fr)] sm:items-stretch sm:gap-5">
        <ProjectCardMedia
          src={project.img}
          alt={project.imgAlt}
          sizes="240px"
          className="h-[200px] sm:h-full sm:min-h-[200px]"
        />
        <div className="flex h-full min-w-0 flex-col items-start sm:py-1">
          <ProjectCardMeta kicker={project.kicker} year={project.year} status={project.status} />
          <h3 className="mt-3 font-display text-[22px] font-normal leading-none text-blueberry">
            {project.title}
          </h3>
          <p className="mt-2 text-[15px] leading-6 text-blueberry">{project.desc}</p>
          <ProjectCardFooter tags={project.tags} links={links} pushBottom="sm" />
        </div>
      </div>
    </li>
  );
}
