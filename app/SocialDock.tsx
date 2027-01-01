import { company } from "./data";
import styles from "./SocialDock.module.css";

const search = encodeURIComponent("Proportio Studio Radomsko");
const profiles = [
  {
    label: company.google ? "Google" : "Google · Wyszukaj studio",
    href: company.google || `https://www.google.com/search?q=${search}`,
    icon: <path d="M22.6 12.26c0-.79-.07-1.55-.2-2.26H12v4.28h5.94a5.04 5.04 0 0 1-2.2 3.32v.01A6.65 6.65 0 0 1 12 18.68a6.7 6.7 0 1 1 0-13.4c1.8 0 3.32.62 4.55 1.8l3.25-3.23A10.97 10.97 0 0 0 12 1a11 11 0 1 0 0 22c6.37 0 10.6-4.47 10.6-10.74Z"/>,
  },
  {
    label: company.socials.Facebook ? "Facebook" : "Facebook · Wyszukaj studio",
    href: company.socials.Facebook || `https://www.facebook.com/search/pages/?q=${search}`,
    icon: <path d="M23 12a11 11 0 1 0-12.72 10.87v-7.7H7.5V12h2.78V9.58c0-2.75 1.64-4.27 4.15-4.27 1.2 0 2.46.21 2.46.21v2.7h-1.38c-1.37 0-1.8.85-1.8 1.72V12h3.05l-.49 3.17h-2.56v7.7A11 11 0 0 0 23 12Z"/>,
  },
  {
    label: "Instagram",
    href: company.socials.Instagram,
    icon: <>
      <g fill="none" stroke="currentColor" strokeWidth="2.1">
        <rect x="2.1" y="2.1" width="19.8" height="19.8" rx="5.6"/>
        <circle cx="12" cy="12" r="4.65"/>
      </g>
      <circle cx="18" cy="6.1" r="1.32"/>
    </>,
  },
  {
    label: "TikTok",
    href: company.socials.TikTok,
    icon: <path d="M13 1h3.8a5.72 5.72 0 0 0 5.37 5.57v3.81a9.43 9.43 0 0 1-5.37-1.7v7.42a7.1 7.1 0 1 1-7.1-7.09l1.12.09v3.92a3.3 3.3 0 1 0 2.18 3.08Z"/>,
  },
];

export default function SocialDock() {
  return <aside aria-label="Znajdź Proportio Studio" className={styles.dock}>
    {profiles.map(({label,href,icon}) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">{icon}</svg>
      <span>{label}</span>
    </a>)}
  </aside>;
}
