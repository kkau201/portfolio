"use client";

import { useEffect } from "react";
import { withBasePath } from "@/lib/paths";

const HOME_PROJECTS = "/#projects";

/** Client redirect for the retired `/projects` archive URL. */
export function ProjectsArchiveRedirect() {
  useEffect(() => {
    window.location.replace(withBasePath(HOME_PROJECTS));
  }, []);

  return (
    <main className="page-wrap py-16 text-left md:py-20">
      <p className="text-blueberry">
        Projects now live on the{" "}
        <a href={withBasePath(HOME_PROJECTS)} className="text-link">
          home page
        </a>
        .
      </p>
    </main>
  );
}
