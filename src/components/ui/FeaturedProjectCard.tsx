import Link from "next/link";
import type { FeaturedProject } from "@/types/portfolio";
import { ProjectCardFooter } from "@/components/ui/ProjectCardFooter";
import { ProjectCardMedia } from "@/components/ui/ProjectCardMedia";
import { ProjectCardMeta } from "@/components/ui/ProjectCardMeta";
import { isExternalHref, resolveProjectLinks } from "@/lib/projectCard";

interface FeaturedProjectCardProps {
  project: FeaturedProject;
  href?: string;
  priority?: boolean;
}

export function FeaturedProjectCard({ project, href, priority = false }: FeaturedProjectCardProps) {
  const links = resolveProjectLinks(project, href);
  const cardHref = links.length === 1 ? links[0].href : undefined;
  const cardClass = `project-card rounded-[28px] border-4 border-lime text-left ${
    cardHref ? "group/arrow cursor-pointer" : ""
  }`;

  const inner = (
    <div className="grid gap-6 rounded-[23px] p-5 sm:p-6 md:grid-cols-2 md:items-stretch md:gap-8 md:p-7">
      <ProjectCardMedia
        src={project.img}
        alt={project.imgAlt}
        imgFit={project.imgFit}
        priority={priority}
        sizes="(min-width: 760px) 50vw, 100vw"
        className="h-[240px] md:h-full md:min-h-[380px]"
      />
      <div className="flex h-full flex-col items-start md:py-1">
        <ProjectCardMeta kicker={project.kicker} year={project.year} status={project.status} />
        <h3 className="mt-4 font-display text-[32px] font-normal leading-none text-blueberry md:text-[36px]">
          {project.title}
        </h3>
        <p className="mt-3 text-[15px] leading-6 text-blueberry">{project.desc}</p>
        <ProjectCardFooter
          tags={project.tags}
          links={links}
          decorativeLinks={Boolean(cardHref)}
          pushBottom="md"
        />
      </div>
    </div>
  );

  if (cardHref) {
    const linkClass = `${cardClass} block no-underline hover:no-underline focus-ring`;
    const ariaLabel = `${links[0].label}: ${project.title}`;

    return (
      <article>
        {isExternalHref(cardHref) ? (
          <a
            href={cardHref}
            className={linkClass}
            aria-label={ariaLabel}
            target="_blank"
            rel="noreferrer"
          >
            {inner}
          </a>
        ) : (
          <Link href={cardHref} className={linkClass} aria-label={ariaLabel}>
            {inner}
          </Link>
        )}
      </article>
    );
  }

  return <article className={cardClass}>{inner}</article>;
}
