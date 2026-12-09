import { PageIntro } from "../../components/PageIntro";
import { journey } from "../../data/journey";

export default function JourneyPage() {

  return (
    <>
      <PageIntro eyebrow="The path so far" title="My Journey">
        From a curious learner to a builder and educator.
      </PageIntro>

      <section className="section" style={{ paddingBottom: "6rem" }}>
        <div className="journey-wrap">
          {/* Timeline */}
          <div className="timeline" role="list">
            {journey.map((item, index) => (
              <article
                key={item.period}
                className="reveal timeline-item"
                role="listitem"
              >
                <span className="timeline-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="timeline-period">{item.period}</span>
                  <h2>{item.title}</h2>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar quote */}
          <aside
            className="reveal journey-note"
          >
            <div className="glyph" aria-hidden="true">⌁</div>
            <p>
              Small steps every day
              <br />
              <em>lead to big dreams.</em>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
