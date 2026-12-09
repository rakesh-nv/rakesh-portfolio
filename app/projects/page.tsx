import { PageIntro } from "../../components/PageIntro";
import { projects } from "../../data/projects";
import { ProjectCard } from "../../components/ProjectCard";

export const metadata = {
  title: "Projects | Rakesh NV",
  description:
    "Android apps designed and built by Rakesh NV with Flutter: Arrow Escape, Nekar Okkoota Matrimony and Quick Doc.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro eyebrow="Portfolio" title="Things I've built">
        Real applications, built with Flutter and shipped to real phones.
      </PageIntro>

      <section className="container page-body">
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
