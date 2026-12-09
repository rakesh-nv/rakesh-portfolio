interface PageIntroProps {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}

export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <header className="container page-head">
      <p className="eyebrow intro">{eyebrow}</p>
      <h1 className="intro intro--2">{title}</h1>
      <div className="subtitle intro intro--3">{children}</div>
    </header>
  );
}
