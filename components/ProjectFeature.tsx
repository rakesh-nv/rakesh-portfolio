import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Project } from "../data/projects";
import { AppIcon } from "./AppIcon";
import { StoreButton } from "./StoreButton";

/** Large, alternating showcase panel used on the home page. */
export function ProjectFeature({ project, index }: { project: Project; index: number }) {
  const shots = project.screenshots.slice(0, 3);

  return (
    <article
      className="work-card spotlight reveal"
      style={{ "--app": project.color } as React.CSSProperties}
      aria-labelledby={`work-${project.slug}`}
    >
      <div className="work-copy">
        <div className="work-head">
          <AppIcon project={project} size={64} />
          <div>
            <p className="work-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {project.category}
            </p>
            <h3 id={`work-${project.slug}`}>{project.name}</h3>
          </div>
        </div>

        <p className="work-tagline">{project.tagline}</p>
        <p className="work-desc">{project.description}</p>

        <ul className="work-features">
          {project.features.slice(0, 4).map((f) => (
            <li key={f}>
              <Check size={15} strokeWidth={2.6} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <ul className="chips" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li className="chip chip--sm" key={t}>
              {t}
            </li>
          ))}
        </ul>

        <div className="work-actions">
          {project.storeUrl && <StoreButton href={project.storeUrl} name={project.name} />}
          <Link className="link-arrow" href={`/projects/${project.slug}`}>
            Read the case study <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className={`work-media${shots.length ? " work-media--shots" : " work-media--banner"}`}>
        {shots.length > 0 ? (
          <div className="shot-fan">
            {shots.map((s, i) => (
              <figure className={`shot shot--${i + 1}`} key={s.src}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  sizes="(max-width: 900px) 40vw, 220px"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        ) : (
          project.banner && (
            <figure className="banner-shot">
              <Image
                src={project.banner.src}
                alt={project.banner.alt}
                width={project.banner.width}
                height={project.banner.height}
                sizes="(max-width: 900px) 92vw, 560px"
                loading="lazy"
              />
            </figure>
          )
        )}
      </div>
    </article>
  );
}
