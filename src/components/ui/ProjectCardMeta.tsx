import type { ProjectStatus } from "@/types/portfolio";
import { MetaPill } from "@/components/ui/MetaPill";

interface ProjectCardMetaProps {
  kicker: string;
  year?: string;
  status?: ProjectStatus;
}

export function ProjectCardMeta({ kicker, year, status }: ProjectCardMetaProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <MetaPill className="bg-strawberry/25 text-tangerine">{kicker}</MetaPill>
      {year ? <MetaPill className="bg-blueberry/10 text-blueberry">{year}</MetaPill> : null}
      {status === "wip" ? <MetaPill className="bg-lime text-blueberry">WIP</MetaPill> : null}
    </div>
  );
}
