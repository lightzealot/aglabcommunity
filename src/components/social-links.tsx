import { SOCIAL } from "@/lib/social";

const LINKS = [
  {
    href: SOCIAL.youtube,
    label: "YouTube",
    icon: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="m10 9 5 3-5 3z" fill="currentColor" />
      </>
    ),
  },
  {
    href: SOCIAL.instagram,
    label: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    href: SOCIAL.web,
    label: "Sitio web",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.500 2.700 3.700 5.700 3.700 9S14.500 18.300 12 21c-2.500-2.700-3.700-5.700-3.700-9S9.500 5.700 12 3z" />
      </>
    ),
  },
];

/** Botones a las redes oficiales. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {LINKS.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label} className="flex h-9 w-9 items-center justify-center rounded-lg bg-veil text-ash hover:text-accent">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {l.icon}
          </svg>
        </a>
      ))}
    </div>
  );
}
