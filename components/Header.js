import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "../styles/SpringleHome.module.css";

const links = [
  ["/#solutions", "Solutions"], ["/catalog", "Catalogue"], ["/case-studies", "Our work"],
  ["/press", "Press & events"], ["/faqs", "FAQs"], ["/?enquiry=assessment#consult", "Book an assessment"]
];

export function SpringleHeader() {
  const [open, setOpen] = useState(false);
  return <>
    <a className={styles.skip} href="#main-content">Skip to content</a>
    <header className={styles.header} onKeyDown={e => { if (e.key === "Escape" && open) { setOpen(false); document.getElementById("springle-menu")?.focus(); } }}>
      <div className={styles.navWrap}>
        <Link className={styles.brand} href="/" aria-label="Springle Robotics home">
          <Image src="/logo.png" width={52} height={52} alt="" />
          <span>Springle Robotics</span>
        </Link>
        <button id="springle-menu" className={styles.menu} type="button" aria-expanded={open} aria-controls="springle-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="springle-nav" aria-label="Main navigation" className={open ? styles.navOpen : styles.nav}>
          {links.map(([href, label], i) => <Link key={href} href={href} onClick={() => setOpen(false)} className={i === links.length - 1 ? styles.navCta : undefined}>{label}</Link>)}
        </nav>
      </div>
    </header>
  </>;
}

// Existing pages still import this slot; _app renders the shared header once.
export default function LegacyHeader() { return null; }
