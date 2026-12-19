import Image from "next/image";
import { useState } from "react";
import styles from "../styles/SpringleHome.module.css";

const links = [
  ["#solutions", "Solutions"], ["#ways-to-work", "Ways to work"], ["#case-studies", "Our work"],
  ["/catalog", "Catalogue"], ["/press", "Press"], ["#consult", "Book an assessment"],
];

const engagementOptions = [
  {
    title: "Robot as a Service",
    subtitle: "A managed rental",
    copy: "Put robots to work without buying the equipment upfront. We agree the rental term, deployment, training and ongoing support around your site and fleet.",
    cta: "Discuss rental",
  },
  {
    title: "Outright purchase",
    subtitle: "Own your robots",
    copy: "Buy the robots that fit your operation. We can help with setup, staff training and a Springle Care plan for ongoing maintenance and support.",
    cta: "Discuss purchase",
  },
  {
    title: "Site fit assessment",
    subtitle: "Start with the workflow",
    copy: "Not sure where to start? We walk the site, review routes and workloads, and recommend whether a robot trial makes sense before you commit.",
    cta: "Book an assessment",
  },
];

export default function SpringleHomeLead() {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.navWrap}>
          <a className={styles.brand} href="/" aria-label="Springle Robotics home">
            <Image src="/logo.png" width={52} height={52} alt="" />
            <span>Springle Robotics</span>
          </a>
          <button className={styles.menu} type="button" aria-expanded={menu} aria-controls="springle-nav" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
          <nav id="springle-nav" aria-label="Main navigation" className={menu ? styles.navOpen : styles.nav}>
            {links.map(([href,label]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} className={href === "#consult" ? styles.navCta : undefined}>{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <section id="main-content" className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Intelligent Automation. Measurable Outcomes.</p>
          <h1>Robotics built around your operations.</h1>
          <p>Managed robotics for hospitality and facilities teams. We assess your site, trial the workflow and support your team after deployment.</p>
          <div className={styles.actions}>
            <a className={styles.cta} href="#consult">Book a site assessment</a>
            <a className={styles.heroLink} href="#case-studies">See our work</a>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image src="/demo5.png" fill sizes="(max-width: 760px) 100vw, 50vw" priority alt="Illustration of a Springle robot assisting in a hospitality setting" />
          <span>Illustrative image</span>
        </div>
      </section>
      <section id="solutions" className={styles.section}>
        <p className={styles.eyebrow}>Our solutions</p>
        <h2>Robots for the work your team does every day.</h2>
        <div className={styles.cards}>
          <article className={styles.card}>
            <div className={styles.product}><Image src="/Butlerbot.jpeg" width={174} height={145} alt="Springle delivery robot" /></div>
            <div><p className={styles.eyebrow}>Delivery &amp; dish clearance</p><h3>Springle Move</h3>
            <p>Clear dishes and deliver food, room-service orders, guest amenities and supplies around hotels, restaurants and venues.</p></div>
          </article>
          <article className={styles.card}>
            <div className={styles.product}><Image src="/Scrubberbot.jpeg" width={174} height={145} alt="Springle commercial cleaning robot" /></div>
            <div><p className={styles.eyebrow}>Large-space commercial cleaning</p><h3>Springle Clean</h3>
            <p>Clean floors in hotel lobbies, restaurants, sports complexes, shopping centres, universities and warehouses.</p></div>
          </article>
        </div>
        <article className={styles.card} id="springle-care" style={{ marginTop: "1.25rem", background: "#e8ede5" }}>
          <div className={styles.product} aria-hidden="true" style={{ textAlign: "center", color: "var(--evergreen)" }}>
            <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ maxWidth: "100%" }}>
              <path d="M32 6c7 5 14 7 22 8v13c0 15-8 24-22 31C18 51 10 42 10 27V14c8-1 15-3 22-8Z" />
              <path d="m22 32 7 7 13-14" />
            </svg>
          </div>
          <div>
            <p className={styles.eyebrow}>Maintenance &amp; support</p>
            <h3>Springle Care</h3>
            <p><strong>Keep your robots ready for the next shift.</strong> Springle Care is our aftercare service for Springle robots. We help prevent avoidable downtime with planned servicing and routine checks. If a robot stops behaving as expected, we help your team troubleshoot and coordinate repairs when needed. We agree the service schedule and support coverage with you upfront.</p>
          </div>
        </article>
      </section>
      <section id="ways-to-work" style={{ background: "#fffef9" }}>
        <div className={styles.section}>
          <p className={styles.eyebrow}>Ways to work with Springle</p>
          <h2>Rent, buy or assess the fit first.</h2>
          <div className={styles.steps}>
            {engagementOptions.map(({ title, subtitle, copy, cta }) => (
              <div key={title}>
                <p className={styles.eyebrow} style={{ marginBottom: ".55rem", color: "#4e654d" }}>{subtitle}</p>
                <h3>{title}</h3>
                <p>{copy}</p>
                <a href="#consult" style={{ display: "inline-block", marginTop: "1rem", color: "var(--evergreen)", fontWeight: 700, textUnderlineOffset: ".25rem" }}>{cta} <span aria-hidden="true">→</span></a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="about" className={styles.process}>
        <div className={styles.section}>
          <p className={styles.eyebrow}>How we work</p>
          <h2>Prove the fit before you scale.</h2>
          <div className={styles.steps}>
            <div><h3>Assess</h3><p>Walk the site and identify the route, workload and operating constraints.</p></div>
            <div><h3>Trial</h3><p>Test during real service and review what changed for staff.</p></div>
            <div><h3>Deploy &amp; support</h3><p>Set up the robots, train your team and support them after rollout.</p></div>
          </div>
        </div>
      </section>
      <section id="industries" className={styles.section}>
        <p className={styles.eyebrow}>Who we work with</p>
        <h2>Hospitality and commercial facilities.</h2>
        <ul className={styles.industries}>
          {["Hotels & venues","Restaurants & cafés","Sports complexes","Shopping centres","Universities","Warehouses"].map(x=><li key={x}>{x}</li>)}
        </ul>
      </section>
    </>
  );
}
