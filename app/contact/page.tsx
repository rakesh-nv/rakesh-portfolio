import { Mail, Github, Linkedin, Phone } from "lucide-react";
import { PageIntro } from "../../components/PageIntro";
import { ContactForm } from "../../components/ContactForm";
import { social, links, isSet } from "../../data/social";

export const metadata = {
  title: "Contact | Rakesh NV",
  description: "Get in touch with Rakesh NV, Flutter developer and software engineer.",
  alternates: { canonical: "/contact" },
};

const items = [
  { key: "email", label: "Email", icon: Mail, value: social.email, href: links.email, external: false },
  { key: "github", label: "GitHub", icon: Github, value: `@${social.github}`, href: links.github, external: true },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin, value: social.linkedin, href: links.linkedin, external: true },
  {
    key: "phone",
    label: "Phone",
    icon: Phone,
    value: social.phone,
    href: isSet(social.phone) ? `tel:${social.phone}` : null,
    external: false,
  },
].filter((i) => i.href);

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Start a conversation" title="Let's connect">
        Have a project, a collaboration idea, or just want to say hello?
      </PageIntro>

      <section className="container page-body">
        <div className="contact-layout">
          <div className="contact-details reveal">
            <p>
              The quickest way to reach me is email. I&apos;m also on GitHub, where you can see
              what I&apos;m working on.
            </p>
            <ul>
              {items.map(({ key, label, icon: Icon, value, href, external }) => (
                <li key={key}>
                  <a
                    className="contact-line"
                    href={href!}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className="contact-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span>
                      <span className="contact-label">{label}</span>
                      <span className="contact-val">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal reveal--d1">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
