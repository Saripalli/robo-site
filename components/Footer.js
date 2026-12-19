import Link from "next/link";
import styles from "../styles/SpringleHome.module.css";

export function SpringleFooter() {
  return <footer className={styles.siteFooter}>
    <div className={styles.footerGrid}>
      <div><strong>Springle Robotics</strong><p>Intelligent Automation. Measurable Outcomes.</p><p>Sydney, Australia</p></div>
      <nav aria-label="Springle services"><Link href="/move">Springle Move</Link><Link href="/clean">Springle Clean</Link><Link href="/care">Springle Care</Link><Link href="/#ways-to-work">Ways to work</Link></nav>
      <nav aria-label="Contact and policies"><a href="mailto:info@springlerobotics.com.au">Email Springle</a><a href="https://www.instagram.com/springlebots/">Instagram</a><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms of use</Link></nav>
    </div>
    <p className={styles.footerLegal}>© {new Date().getFullYear()} Springle Robotics Pty Ltd.</p>
  </footer>;
}

// The shared footer now lives in _app.
export default function LegacyFooter() { return null; }
