import { PageIntro } from "../../components/PageIntro";
import { achievements } from "../../data/achievements";

export default function AchievementsPage() {

  return (
    <>
      <PageIntro eyebrow="Milestones" title="Achievements">
        Some milestones I&apos;m proud of.
      </PageIntro>

      <section className="section achievements-page">
        <div className="achievement-grid">
          {achievements.map(([title, detail, icon], i) => (
            <article
              key={title}
              className="reveal achievement-card card"
            >
              <div className="achievement-icon" aria-hidden="true">
                {icon}
              </div>
              <h2>{title}</h2>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
