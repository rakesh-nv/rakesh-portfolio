import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/projects";
import { AppIcon } from "./AppIcon";

/** Compact card used on the /projects index. */
export function ProjectCard({ project }: { project: Project; index?: number }) {
  const cover = project.banner ?? project.screenshots[0];

  return (
    <article
      className="app-card spotlight reveal"
      style={{ "--app": project.color } as React.CSSProperties}
    >
      {cover && (
        <div className={`app-card__cover${project.banner ? "" : " app-card__cover--tall"}`}>
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 360px"
          />
        </div>
      )}
      <div className="app-card__head">
        <AppIcon project={project} size={52} />
        <div>
          <h2>{project.name}</h2>
          <p className="app-card__cat">{project.category}</p>
        </div>
      </div>
      <p className="app-card__desc">{project.description}</p>
      <ul className="chips" aria-label="Technologies">
        {project.technologies.slice(0, 5).map((t) => (
          <li className="chip chip--sm" key={t}>
            {t}
          </li>
        ))}
      </ul>
      <div className="app-card__foot">
        <Link className="link-arrow" href={`/projects/${project.slug}`}>
          Case study <ArrowUpRight size={15} />
        </Link>
        {project.storeUrl && (
          <a className="link-quiet" href={project.storeUrl} target="_blank" rel="noopener noreferrer">
            Google Play ↗
          </a>
        )}
      </div>
    </article>
  );
}
