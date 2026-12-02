import type { ProjectCta } from "@/types/portfolio";
import { ViewLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

interface ProjectCardFooterProps {
  tags: string[];
  links: ProjectCta[];
  /** When the whole card is clickable, render link labels without nested anchors. */
  decorativeLinks?: boolean;
  /** Breakpoint that pushes tags/links to the bottom of a flex column. */
  pushBottom?: "sm" | "md";
}

export function ProjectCardFooter({
  tags,
  links,
  decorativeLinks = false,
  pushBottom = "md",
}: ProjectCardFooterProps) {
  if (tags.length === 0 && links.length === 0) return null;

  const pushClass =
    pushBottom === "sm" ? "sm:mt-auto sm:pt-4" : "md:mt-auto md:pt-5";
  const tagsSpacing = pushBottom === "sm" ? "mt-3" : "mt-4";
  const linksSpacing = pushBottom === "sm" ? "mt-2" : "mt-3";

  return (
    <>
      {tags.length > 0 ? (
        <div className={`${tagsSpacing} flex flex-wrap gap-2 ${pushClass}`}>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      ) : null}
      {links.length > 0 ? (
        <div
          className={`${linksSpacing} flex flex-row flex-wrap items-center gap-x-6 gap-y-2 ${
            tags.length === 0 ? pushClass : ""
          }`}
        >
          {links.map((link) => (
            <ViewLink key={link.href} href={decorativeLinks ? undefined : link.href}>
              {link.label}
            </ViewLink>
          ))}
        </div>
      ) : null}
    </>
  );
}
