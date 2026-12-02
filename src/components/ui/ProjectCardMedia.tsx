import type { CSSProperties } from "react";
import { AssetImage } from "@/components/ui/AssetImage";

interface ProjectCardMediaProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgFit?: "cover" | "contain";
  priority?: boolean;
}

export function ProjectCardMedia({
  src,
  alt,
  sizes,
  className = "",
  imgFit = "cover",
  priority = false,
}: ProjectCardMediaProps) {
  const contain = imgFit === "contain";
  const objectFit = contain ? "contain" : "cover";
  const style: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit,
  };

  return (
    <div
      className={`project-card-media overflow-hidden rounded-[18px] ${
        contain ? "project-card-media-contain" : ""
      } ${className}`}
    >
      <AssetImage
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`h-full w-full max-w-none ${contain ? "object-contain" : "object-cover"}`}
        style={style}
      />
    </div>
  );
}
