import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/SpringleHome.module.css";

export const offerings = {
  move: { name: "Springle Move", label: "Delivery & dish clearance", headline: "Keep service moving.", intro: "Take repetitive carrying off your team’s hands. We assess how food, dishes, guest amenities and supplies move through your venue, then recommend a delivery robot and workflow that fit.", interest: "assessment", cta: "Book a workflow assessment",
    jobs: [
      ["Dish clearance", "Move loaded trays or tubs from clearing stations to stewarding. Check load, tray fit, route and turnaround during real service."],
      ["Food delivery", "Take orders from the pass to service points so staff can spend more time with guests."],
      ["Room service & internal deliveries", "Move orders, guest amenities and supplies along suitable routes. Lifts, doors and hand-off points are assessed before deployment."],
    ] },
  clean: { name: "Springle Clean", label: "Commercial floor cleaning", headline: "The right robot for the floor.", intro: "From hotel lobbies and restaurants to shopping centres, universities, sports complexes and warehouses, we assess a wide range of commercial floor-cleaning jobs. We recommend the machine that fits your floors, traffic and cleaning schedule, rather than starting with a model list.", interest: "assessment", cta: "Book a cleaning assessment",
    jobs: [
      ["Hard-floor scrubbing", "Daily cleaning for suitable tile, vinyl or sealed concrete in lobbies, dining areas and shopping centres. Floor finishes and cleaning products need to be compatible.", "/clean-scrub.svg", "Illustration of a scrubber on a tiled hotel lobby floor"],
      ["Dry sweeping", "Pick up loose debris on suitable large hard floors, including warehouse aisles and back-of-house areas. Debris, aisle width and vehicle traffic affect the choice.", "/clean-sweep.svg", "Illustration of a sweeper in a warehouse aisle"],
      ["Commercial carpet vacuuming", "Routine upkeep for suitable carpet in corridors, offices, universities and venues. We check carpet type, transitions and how the area is used.", "/clean-vacuum.svg", "Illustration of a vacuum robot in a carpeted venue"],
    ] },
  care: { name: "Springle Care", label: "Maintenance & support", headline: "Keep your robots ready for the next shift.", intro: "Springle Care is the aftercare service for Springle robots. Planned servicing, practical troubleshooting and repair coordination help your team minimise avoidable downtime. We agree the maintenance schedule and support coverage with you upfront.", interest: "support", cta: "Talk to Springle Care",
    jobs: [
      ["Planned maintenance", "Agree a servicing schedule that suits the robot, its workload and your site. Routine checks help catch wear and operating issues early."],
      ["Help when something goes wrong", "Tell us what the robot is doing and when it started. We’ll help diagnose the issue and agree what to do next."],
      ["Repairs & parts coordination", "If the issue needs parts or an onsite repair, we help coordinate the next step. Coverage depends on your service arrangement."],
    ] }
};

export function PageMeta({ title, description, route }) {
  const url = `https://springlerobotics.com.au${route}`;
  return <Head>
    <title>{title} | Springle Robotics</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <meta property="og:title" content={`${title} | Springle Robotics`} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
  </Head>;
}

export function EditorialHero({label, title, intro, action, interest}) {
  return <div className={styles.editorialHero}><div className={styles.section}>
    <p className={styles.eyebrow}>{label}</p><h1>{title}</h1><p>{intro}</p>
    {action && <Link className={styles.cta} href={`/?enquiry=${interest || "assessment"}#consult`}>{action}</Link>}
  </div></div>;
}

export default function SolutionPage({ offering }) {
  const info = offerings[offering];
  return <main className={styles.editorial}>
    <PageMeta title={info.name} description={info.intro} route={`/${offering}`} />
    <EditorialHero label={info.name} title={info.headline} intro={info.intro} action={info.cta} interest={info.interest} />
    <section className={styles.section} aria-labelledby="solution-jobs">
      <p className={styles.eyebrow}>{info.label}</p>
      <h2 id="solution-jobs">{offering === "clean" ? "Three examples of what we assess" : offering === "care" ? "What Springle Care covers" : "Where delivery robots can help"}</h2>
      <div className={styles.editorialGrid}>
        {info.jobs.map(([title, copy, src, alt]) => <article className={styles.editorialCard} key={title}>
          {src && <figure><Image src={src} alt={alt} width={720} height={440} unoptimized /><figcaption>Illustration only</figcaption></figure>}
          <div><h3>{title}</h3><p>{copy}</p></div>
        </article>)}
      </div>
      {offering === "clean" && <p className={styles.disclaimer}>Examples of cleaning tasks, not models in stock. Other commercial floor-cleaning needs can be assessed case by case.</p>}
    </section>
    {offering !== "care" && <section className={styles.process}><div className={styles.section}>
      <p className={styles.eyebrow}>How we recommend a robot</p><h2>Start with the site, not the spec sheet.</h2>
      <div className={styles.steps}>
        <div><h3>Walk the site</h3><p>{offering === "clean" ? "We review surfaces, traffic, obstacles, charging and when crews can clean." : "We review routes, hand-off points, the typical load and busy periods."}</p></div>
        <div><h3>Recommend the fit</h3><p>We explain the options, where automation is useful, and any work your team should keep doing manually.</p></div>
        <div><h3>Trial if it makes sense</h3><p>We agree what success looks like and test in real conditions before discussing a rollout.</p></div>
      </div>
    </div></section>}
    <section className={styles.section} aria-label="Next step"><Link className={styles.cta} href={`/?enquiry=${info.interest}#consult`}>{info.cta}</Link><Link className={styles.textLink} style={{ marginLeft: "1rem" }} href="/faqs">Read the FAQs →</Link></section>
  </main>;
}
