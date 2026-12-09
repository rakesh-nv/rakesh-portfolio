import Image from "next/image";
import type { Project } from "../data/projects";

export function AppIcon({
  project,
  size = 64,
  priority = false,
}: {
  project: Pick<Project, "icon" | "iconFit" | "name">;
  size?: number;
  priority?: boolean;
}) {
  return (
    <span
      className={`app-icon app-icon--${project.iconFit}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={project.icon}
        alt={`${project.name} app icon`}
        width={size * 2}
        height={size * 2}
        priority={priority}
      />
    </span>
  );
}
