import { subjects, resources } from "../../data/teaching";

export default function TeachingPage() {

  return (
    <>
      {/* Hero */}
      <header className="section teaching-hero">
        <p
          className="reveal eyebrow"
        >
          Educator
        </p>
        <h1 className="reveal"
        >
          I don&apos;t just build software.
          <br />I teach people how software works.
        </h1>
        <p className="reveal"
        >
          Currently working in BCA education, teaching and guiding students in
          software and computer science topics.
        </p>
      </header>

      {/* Layout */}
      <section className="section" style={{ paddingBottom: "6rem" }}>
        <div className="teaching-layout">
          {/* Main column */}
          <div>
            {/* Subjects */}
            <div className="reveal"
            >
              <p className="eyebrow" style={{ marginBottom: ".3rem" }}>
                Subjects I Teach
              </p>
              <div className="subject-list" role="list">
                {subjects.map((subject, i) => (
                  <div
                    key={subject}
                    className="reveal subject-row"
                    role="listitem"
                  >
                    <span className="subject-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="subject-name">{subject}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Philosophy */}
            <div
              className="reveal philosophy"
            >
              <p className="eyebrow">Teaching Philosophy</p>
              <h2>
                Learning sticks when ideas become things you can build.
              </h2>
              <p>
                Clear foundations, small experiments, and practical feedback
                make technical learning feel possible — and rewarding. The best
                way to understand software is to write it.
              </p>
            </div>
          </div>

          {/* Resources sidebar */}
          <aside
            className="reveal resources-card card"
          >
            <span className="eyebrow">Learning Resources</span>
            {resources.map((resource, i) => (
              <div className="resource-row" key={resource.name}>
                <div>
                  <span className="subject-num" style={{ display: "block", marginBottom: ".2rem" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="resource-name">{resource.name}</span>
                  <span style={{ fontSize: ".7rem", color: "var(--muted)", display: "block" }}>
                    {resource.tag}
                  </span>
                </div>
                <span className="resource-tag">
                  {resource.link ? "Available" : "Coming soon"}
                </span>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
