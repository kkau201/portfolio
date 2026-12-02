import type { Metadata } from "next";
import { ProjectsArchiveRedirect } from "@/components/ProjectsArchiveRedirect";

export const metadata: Metadata = {
  title: "Projects | Kayla Kautai",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function ProjectsPage() {
  return <ProjectsArchiveRedirect />;
}
