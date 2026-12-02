import type { ProjectCardContent, ProjectCta } from "@/types/portfolio";

export function isExternalHref(href: string): boolean {
  return href.startsWith("http") || href.startsWith("mailto:");
}

/** Prefer explicit links; otherwise build a single CTA from href. */
export function resolveProjectLinks(
  project: ProjectCardContent,
  fallbackHref?: string,
): ProjectCta[] {
  if (project.links && project.links.length > 0) {
    return project.links;
  }
  const href = fallbackHref ?? project.href;
  if (!href) return [];
  return [{ label: project.ctaLabel ?? "View case study", href }];
}
