export function PlayGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.6 2.3C3.2 2.6 3 3.1 3 3.7v16.6c0 .6.2 1.1.6 1.4l9.5-9.7z" fill="#00b3ff" />
      <path d="M16.4 8.4 13.1 12l3.3 3.6 4.2-2.4c.7-.4.7-2 0-2.4z" fill="#ffce3a" />
      <path d="M3.6 21.7c.3.2.7.2 1.1 0l11.7-6.1-3.3-3.6z" fill="#00d96b" />
      <path d="M3.6 2.3c.3-.2.7-.2 1.1 0l11.7 6.1-3.3 3.6z" fill="#ff3a44" />
    </svg>
  );
}

export function StoreButton({ href, name }: { href: string; name: string }) {
  return (
    <a
      className="store-btn"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Get ${name} on Google Play (opens in a new tab)`}
    >
      <PlayGlyph />
      <span className="store-btn__text">
        <small>Get it on</small>
        <b>Google Play</b>
      </span>
    </a>
  );
}
