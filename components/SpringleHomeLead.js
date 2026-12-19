import Image from "next/image";
import Link from "next/link";
import styles from "../styles/SpringleHome.module.css";

const engagementOptions = [
  {
    title: "Robot as a Service",
    subtitle: "A managed rental",
    copy: "Put robots to work without buying the equipment upfront. We agree the rental term, deployment, training and ongoing support around your site and fleet.",
    cta: "Discuss rental", interest: "rental",
  },
  {
    title: "Outright purchase",
    subtitle: "Own your robots",
    copy: "Buy the robots that fit your operation. We can help with setup, staff training and a Springle Care plan for ongoing maintenance and support.",
    cta: "Discuss purchase", interest: "purchase",
  },
  {
    title: "Site fit assessment",
    subtitle: "Start with the workflow",
    copy: "Not sure where to start? We walk the site, review routes and workloads, and recommend whether a robot trial makes sense before you commit.",
    cta: "Book an assessment", interest: "assessment",
  },
];

export default function SpringleHomeLead() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Intelligent Automation. Measurable Outcomes.</p>
          <h1>Robotics built around your operations.</h1>
          <p>Managed robotics for hospitality and facilities teams. We assess your site, trial the workflow and support your team after deployment.</p>
          <div className={styles.actions}>
            <Link className={styles.cta} href="/?enquiry=assessment#consult">Book a site assessment</Link>
            <a className={styles.heroLink} href="#case-studies">See our work</a>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image src="/demo5.png" fill sizes="(max-width: 760px) 100vw, 50vw" priority alt="Illustration of a Springle robot assisting in a hospitality setting" />
          <span>Illustrative image</span>
        </div>
      </section>
      <aside className={styles.proofStrip} aria-label="Customer pilot result">
        <div>
          <p className={styles.eyebrow}>One-month Sydney café pilot</p>
          <p><strong>1.5 staff hours saved per day</strong> <span>reported in Springle’s Kikato pilot. Results vary by site.</span></p>
        </div>
        <Link className={styles.textLink} href="/case-studies/kikato-cafe">Read the café case study →</Link>
      </aside>
      <section id="solutions" className={styles.section}>
        <p className={styles.eyebrow}>Our solutions</p>
        <h2>Robots for the work your team does every day.</h2>
        <div className={styles.cards}>
          <article className={styles.card}>
            <div className={styles.product}><Image src="/Butlerbot.jpeg" width={174} height={145} alt="Springle delivery robot" /></div>
            <div><p className={styles.eyebrow}>Delivery &amp; dish clearance</p><h3>Springle Move</h3>
            <p>Clear dishes and deliver food, room-service orders, guest amenities and supplies around hotels, restaurants and venues.</p><Link className={styles.textLink} href="/move">Explore Springle Move →</Link></div>
          </article>
          <article className={styles.card}>
            <figure className={styles.product}>
              <Image src="/clean-home-illustration.webp" width={320} height={240} sizes="(max-width: 345px) 140px, (max-width: 760px) 32vw, 200px" alt="Fictional ivory and sage-green commercial floor scrubber" />
              <figcaption style={{ fontSize: ".68rem", color: "var(--muted)", textAlign: "center" }}>Illustration only</figcaption>
            </figure>
            <div><p className={styles.eyebrow}>Large-space commercial cleaning</p><h3>Springle Clean</h3>
            <p>From scrubbing hard floors to sweeping warehouses and vacuuming commercial carpet, we assess your site and recommend the right robot for the job.</p><Link className={styles.textLink} href="/clean">Explore Springle Clean →</Link></div>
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
            <Link className={styles.textLink} href="/care">Explore Springle Care →</Link>
          </div>
        </article>
      </section>
      <section id="ways-to-work" style={{ background: "#fffef9" }}>
        <div className={styles.section}>
          <p className={styles.eyebrow}>Ways to work with Springle</p>
          <h2>Rent, buy or assess the fit first.</h2>
          <div className={styles.steps}>
            {engagementOptions.map(({ title, subtitle, copy, cta, interest }) => (
              <div key={title}>
                <p className={styles.eyebrow} style={{ marginBottom: ".55rem", color: "#4e654d" }}>{subtitle}</p>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Link className={styles.textLink} href={`/?enquiry=${interest}#consult`}>{cta} <span aria-hidden="true">→</span></Link>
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
