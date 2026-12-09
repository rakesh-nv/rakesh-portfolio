import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "../../../data/projects";
import { links } from "../../../data/social";

interface Props {
  project: Project;
  next: Project;
}

/** Case study body. Animations are handled by the site-wide `.reveal` observer. */
export function CaseStudyClient({ project, next }: Props) {
  return (
    <>
      <section className="container case-layout">
        <div className="case-content">
          <CaseSection title="Overview" text={project.overview} />
          <CaseSection title="The problem" text={project.problem} />
          <CaseSection title="The solution" text={project.solution} />

          {project.features.length > 0 && (
            <article className="case-info reveal">
              <h2>Key features</h2>
              <ul>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </article>
          )}

          <CaseSection title="My contribution" text={project.contribution} />
          <CaseSection title="Challenges" text={project.challenges} />
          <CaseSection title="Lessons learned" text={project.lessons} />
        </div>

        <aside className="architecture reveal" aria-label="Architecture">
          <p className="eyebrow eyebrow--plain">Architecture</p>
          <ol>
            {project.architecture.map((part, i) => (
              <li className="arch-node" key={part}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {part}
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="container case-next reveal">
        <p className="eyebrow">Continue exploring</p>
        <h2>
          Up next: <span className="accent">{next.name}</span>
        </h2>
        <div className="case-next__actions">
          <Link className="btn btn--primary" href={`/projects/${next.slug}`}>
            <span>View {next.name}</span>
            <span className="btn__orb" aria-hidden="true">
              <ArrowRight size={16} strokeWidth={2.4} />
            </span>
          </Link>
          <a className="btn btn--ghost" href={links.email ?? "/#contact"}>
            Work together
          </a>
        </div>
      </section>
    </>
  );
}

function CaseSection({ title, text }: { title: string; text: string }) {
  if (!text) return null;
  return (
    <article className="case-info reveal">
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  );
}
