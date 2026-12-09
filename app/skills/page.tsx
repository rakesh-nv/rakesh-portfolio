import { PageIntro } from "../../components/PageIntro";
import { skillGroups } from "../../data/skills";

function levelClass(level: string) {
  return level.toLowerCase().replace(/ /g, "-");
}

export default function SkillsPage() {

  return (
    <>
      <PageIntro eyebrow="Capabilities" title="My Skills">
        Technologies I use to build, solve and create.
      </PageIntro>

      <section className="section skills-page">
        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <article
              key={group.name}
              className="reveal skill-group card"
            >
              <h2>{group.name}</h2>

              {group.items.map(([skill, level], si) => (
                <div
                  key={skill}
                  className="reveal skill-row"
                >
                  <span className="skill-name">{skill}</span>
                  <span className={`skill-level ${levelClass(level)}`}>
                    {level}
                  </span>
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
