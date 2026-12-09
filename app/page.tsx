import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { projects } from "../data/projects";
import { journey } from "../data/journey";
import { stack } from "../data/skills";
import { principles } from "../data/principles";
import { social, links } from "../data/social";
import { ProjectFeature } from "../components/ProjectFeature";
import { AppIcon } from "../components/AppIcon";

const marquee = [
  "Flutter",
  "Dart",
  "Firebase",
  "Supabase",
  "RevenueCat",
  "REST APIs",
  "GetX",
  "Hive",
  "PostgreSQL",
  "Git",
];

const facts = [
  { num: "3", accent: "", label: "Apps designed & built end to end" },
  { num: "2", accent: "", label: "Apps live on Google Play" },
  { num: "EN", accent: " + ಕ", label: "Bilingual matrimony platform" },
  { num: "MCA", accent: "", label: "Master of Computer Applications" },
];

export default function Home() {
  const arrow = projects.find((p) => p.slug === "arrow-escape")!;
  const nekar = projects.find((p) => p.slug === "nekar-okkoota-matrimony")!;
  const quickDoc = projects.find((p) => p.slug === "quick-doc")!;
  const sameAs = [links.github, links.linkedin].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rakesh NV",
    url: "https://rakeshnv.dev",
    jobTitle: "Flutter Developer & Software Engineer",
    ...(sameAs.length ? { sameAs } : {}),
    knowsAbout: ["Flutter", "Dart", "Firebase", "Supabase", "RevenueCat", "Mobile app development"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker intro">
              <span className="kicker-dot" aria-hidden="true" />
              Flutter developer · Software engineer
            </p>

            <h1 id="hero-title" className="hero-title intro intro--2">
              I build mobile apps
              <br />
              that{" "}
              <span className="hero-accent">
                ship.
                <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 10 Q 55 1 105 7 T 197 5" />
                </svg>
              </span>
            </h1>

            <p className="hero-lead intro intro--3">
              I&apos;m <strong>Rakesh NV</strong>. I design, build and publish Android apps end to end
              with Flutter: a maze puzzle game, a bilingual matrimony platform and an
              all-in-one document toolkit.
            </p>

            <div className="hero-actions intro intro--4">
              <a className="btn btn--primary" href="#work">
                <span>Explore my projects</span>
                <span className="btn__orb" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={2.4} />
                </span>
              </a>
              <a className="btn btn--ghost" href="#contact">
                Contact me
              </a>
            </div>
          </div>

          <div className="hero-visual intro intro--3" aria-hidden="true">
            <div className="hero-stage">
              <div className="hero-stage__grid" />
              <div className="hero-stage__glow" />

              <div className="device">
                <div className="device__screen">
                  <Image
                    src="/projects/arrow-escape/hero-daily-board.png"
                    alt=""
                    width={1080}
                    height={2400}
                    sizes="(max-width: 900px) 52vw, 250px"
                    priority
                  />
                </div>
              </div>

              <div className="float-card float-card--a">
                <AppIcon project={arrow} size={40} priority />
                <div>
                  <b>Arrow Escape</b>
                  <span>Live on Google Play</span>
                </div>
              </div>

              <div className="float-card float-card--b">
                <AppIcon project={nekar} size={40} priority />
                <div>
                  <b>Nekar Okkoota</b>
                  <span>Supabase · RevenueCat</span>
                </div>
              </div>

              <div className="float-card float-card--c">
                <AppIcon project={quickDoc} size={40} priority />
                <div>
                  <b>Quick Doc</b>
                  <span>On-device OCR</span>
                </div>
              </div>

              <div className="float-code">
                <span className="tok-muted">$</span> flutter build appbundle
                <br />
                <span className="tok-ok">✓</span> Built app-release.aab
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <ul className="facts">
            {facts.map((f, i) => (
              <li className={`fact reveal reveal--d${i}`} key={f.label}>
                <span className="fact__num">
                  {f.num}
                  {f.accent && <span className="accent">{f.accent}</span>}
                </span>
                <span className="fact__lbl">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────────────────── MARQUEE ───────────────────────── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <span className="marquee__group" key={copy}>
              {marquee.map((m) => (
                <span key={m}>
                  {m}
                  <i>●</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ───────────────────────── WORK ───────────────────────── */}
      <section id="work" className="block" aria-labelledby="work-title">
        <div className="container">
          <header className="section-head reveal">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="work-title" className="section-title">
                Real apps, <span className="accent">built to be used.</span>
              </h2>
            </div>
            <p className="section-lead">
              Every product here was taken from idea to release: design, engineering, backend,
              monetisation and the store listing.
            </p>
          </header>

          <div className="work-list">
            {projects.map((p, i) => (
              <ProjectFeature project={p} index={i} key={p.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── ABOUT ───────────────────────── */}
      <section id="about" className="block block--ruled" aria-labelledby="about-title">
        <div className="container about-grid">
          <div className="about-copy reveal">
            <p className="eyebrow">About me</p>
            <h2 id="about-title" className="section-title">
              Hey, I&apos;m <span className="accent">Rakesh.</span>
            </h2>
            <p className="about-lead">
              I&apos;m a software engineer with a Master of Computer Applications from Cambridge
              Institute of Technology, Bangalore. Flutter is where I do my best work: I take apps
              from a blank project to a signed release on Google Play.
            </p>
            <p>
              I like building practical products: things people open every day to solve a real
              problem, like finding a life partner, scanning a document, or unwinding with a good
              puzzle. That means caring about the boring parts too: database design, subscription
              webhooks, offline storage, analytics and the store listing.
            </p>
            <p>
              I also teach BCA students software engineering and programming. Explaining how
              software works keeps my own fundamentals sharp.
            </p>
            <div className="about-links">
              <Link className="link-arrow" href="/journey">
                My journey <ArrowUpRight size={16} />
              </Link>
              <Link className="link-arrow" href="/teaching">
                Teaching <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <aside className="timeline-card spotlight reveal reveal--d1" aria-label="Education and experience">
            <p className="eyebrow eyebrow--plain">The path so far</p>
            <ol className="mini-timeline">
              {journey.map((j) => (
                <li key={`${j.period}-${j.title}`}>
                  <span className="mini-timeline__when">{j.period}</span>
                  <span className="mini-timeline__what">{j.title}</span>
                  <span className="mini-timeline__where">{j.detail}</span>
                </li>
              ))}
            </ol>
            <p className="timeline-card__quote">
              “Small steps every day <span className="accent">lead to big dreams.</span>”
            </p>
          </aside>
        </div>
      </section>

      {/* ───────────────────────── SKILLS ───────────────────────── */}
      <section id="skills" className="block block--ruled" aria-labelledby="skills-title">
        <div className="container">
          <header className="section-head reveal">
            <div>
              <p className="eyebrow">Technical skills</p>
              <h2 id="skills-title" className="section-title">
                The stack behind <span className="accent">the apps.</span>
              </h2>
            </div>
            <p className="section-lead">
              Tools I&apos;ve used in production, not just in tutorials. Each one appears in at least
              one of the apps above.
            </p>
          </header>

          <div className="stack-grid">
            {stack.map((group, i) => (
              <article className={`stack-card spotlight reveal reveal--d${i}`} key={group.name}>
                <span className="stack-card__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{group.name}</h3>
                <p>{group.blurb}</p>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li className="chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── PRINCIPLES ───────────────────────── */}
      <section id="principles" className="block block--ruled" aria-labelledby="principles-title">
        <div className="container">
          <header className="section-head section-head--stack reveal">
            <p className="eyebrow">Development principles</p>
            <h2 id="principles-title" className="section-title">
              How I like to <span className="accent">build software.</span>
            </h2>
          </header>

          <ol className="values reveal">
            {principles.map((p, i) => (
              <li className="value" key={p.title}>
                <span className="value__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────────────────── CONTACT ───────────────────────── */}
      <section id="contact" className="block" aria-labelledby="contact-title">
        <div className="container">
          <div className="cta-panel reveal">
            <div className="cta-panel__glow" aria-hidden="true" />
            <p className="eyebrow">Let&apos;s talk</p>
            <h2 id="contact-title" className="cta-title">
              Have an app idea?
              <br />
              <span className="accent">Let&apos;s build it.</span>
            </h2>
            <p className="cta-lead">
              Whether it&apos;s a Flutter project, a collaboration or a question about one of my apps,
              I&apos;d love to hear from you.
            </p>

            <div className="cta-actions">
              {links.email && (
                <a className="btn btn--accent" href={links.email}>
                  <Mail size={18} /> Email me
                </a>
              )}
              {links.github && (
                <a className="btn btn--ghost" href={links.github} target="_blank" rel="noopener noreferrer">
                  <Github size={18} /> GitHub
                </a>
              )}
              {links.linkedin && (
                <a className="btn btn--ghost" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={18} /> LinkedIn
                </a>
              )}
            </div>

            <dl className="cta-meta">
              {links.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={links.email}>{social.email}</a>
                  </dd>
                </div>
              )}
              {links.github && (
                <div>
                  <dt>GitHub</dt>
                  <dd>
                    <a href={links.github} target="_blank" rel="noopener noreferrer">
                      @{social.github}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt>Prefer a form?</dt>
                <dd>
                  <Link href="/contact">Send a message →</Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
