import Link from "next/link";
import { PageIntro } from "../../components/PageIntro";

export const metadata = {
  title: "Resume | Rakesh NV",
  description: "View and download the professional resume of Rakesh NV — Flutter Developer and Educator.",
};

export default function ResumePage() {
  return (
    <>
      <PageIntro eyebrow="Profile" title="Resume">
        A concise view of my education, skills and the products I build.
      </PageIntro>

      <section className="section resume-page">
        <div className="resume-wrap">
          {/* Main card */}
          <article className="resume-card card">
            <p className="eyebrow">Rakesh NV</p>
            <h2>
              Flutter Developer
              <br />
              <em className="em-gold">&amp; Educator</em>
            </h2>

            <div className="resume-divider" />

            <p className="eyebrow" style={{ marginBottom: ".6rem" }}>
              Sections
            </p>
            <div className="resume-sections">
              {["Profile", "Education", "Experience", "Projects", "Skills", "Achievements"].map(
                (s) => (
                  <span key={s}>{s}</span>
                )
              )}
            </div>

            <div className="actions">
              <a
                className="button gold"
                href="/resume/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open resume PDF in new tab"
              >
                View Resume ↗
              </a>
              <a
                className="button"
                href="/resume/resume.pdf"
                download="Rakesh_NV_Resume.pdf"
                aria-label="Download resume as PDF"
              >
                Download PDF ↓
              </a>
            </div>

            <p className="resume-note">
              Place your file at{" "}
              <code>public/resume/resume.pdf</code> to activate the
              document links above.
            </p>
          </article>

          {/* Sidebar */}
          <aside className="print-note card">
            <p className="eyebrow">Print ready</p>
            <h2>
              A clean, focused profile for opportunities that matter.
            </h2>
            <p
              style={{
                fontSize: ".82rem",
                color: "var(--muted)",
                lineHeight: 1.7,
                margin: "0 0 1.2rem",
              }}
            >
              The resume PDF is print-optimised with clear typography and no
              dark backgrounds — ready for recruiters, colleges and clients.
            </p>
            <Link href="/contact" className="text-link">
              Get in touch →
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
