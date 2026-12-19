import Image from "next/image";
import { useState } from "react";
import styles from "../styles/SpringleHome.module.css";

const links = [
  ["#solutions", "Solutions"], ["#case-studies", "Our work"], ["#about", "About"],
  ["/catalog", "Catalogue"], ["/press", "Press"], ["#consult", "Book an assessment"],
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
