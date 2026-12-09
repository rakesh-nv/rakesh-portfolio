import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Star, Download } from "lucide-react";
import { projects } from "../../../data/projects";
import { AppIcon } from "../../../components/AppIcon";
import { StoreButton } from "../../../components/StoreButton";
import { CaseStudyClient } from "./CaseStudyClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name} — ${project.category} | Rakesh NV`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      images: project.banner ? [{ url: project.banner.src }] : [{ url: project.icon }],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
    <div style={{ "--app": project.color } as React.CSSProperties}>
      <section className="container case-hero">
        <Link className="back-link" href="/projects">
          <ArrowLeft size={15} /> All projects
        </Link>

        <div className="case-hero__head intro">
          <AppIcon project={project} size={88} priority />
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.name}</h1>
          </div>
        </div>

        <p className="case-hero__lead intro intro--2">{project.description}</p>

        <div className="case-hero__meta intro intro--3">
          <span className="chip">{project.platform}</span>
          {project.rating && (
            <span className="chip">
              <Star size={13} fill="currentColor" /> {project.rating}
            </span>
          )}
          {project.downloads && (
            <span className="chip">
              <Download size={13} /> {project.downloads} downloads
            </span>
          )}
        </div>

        <ul className="chips intro intro--3" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li className="chip chip--sm" key={t}>
              {t}
            </li>
          ))}
        </ul>

        {project.storeUrl && (
          <div className="case-hero__cta intro intro--4">
            <StoreButton href={project.storeUrl} name={project.name} />
          </div>
        )}
      </section>

      <section className="container case-gallery" aria-label={`${project.name} screenshots`}>
        {project.screenshots.length > 0 ? (
          <div className="gallery-rail">
            {project.screenshots.map((s, i) => (
              <figure className="shot" key={s.src}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  sizes="(max-width: 700px) 62vw, 240px"
                  priority={i < 2}
                />
              </figure>
            ))}
          </div>
        ) : (
          project.banner && (
            <figure className="banner-shot banner-shot--wide">
              <Image
                src={project.banner.src}
                alt={project.banner.alt}
                width={project.banner.width}
                height={project.banner.height}
                sizes="(max-width: 1000px) 92vw, 960px"
                priority
              />
            </figure>
          )
        )}
      </section>

      <CaseStudyClient project={project} next={next} />
    </div>
  );
}
