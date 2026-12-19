import Link from "next/link";
import ProductCatalog from "../components/ProductCatalog";
import { EditorialHero, PageMeta } from "../components/SpringleSolutions";
import styles from "../styles/SpringleHome.module.css";

const groups = [
  ["/move", "Springle Move", "Robots for dish clearance, food delivery, room service and internal runs."],
  ["/clean", "Springle Clean", "Wide-ranging commercial floor cleaning. We assess what needs cleaning and recommend the right robot for your site."],
  ["/care", "Springle Care", "Planned maintenance, practical support and repair coordination for Springle robots."],
];

export default function CatalogPage() {
  return <main className={styles.editorial}>
    <PageMeta title="Robot catalogue and services" description="Explore Springle Move, assessment-led commercial cleaning with Springle Clean, and maintenance and support with Springle Care." route="/catalog" />
    <EditorialHero label="Robot catalogue & services" title="Find the right fit for the job." intro="Browse examples of service robots and explore what Springle can assess, deploy and support at your site." action="Book a site assessment" />
    <section className={styles.section} aria-labelledby="browse-springle">
      <h2 id="browse-springle">Explore our services</h2>
      <div className={styles.editorialGrid}>{groups.map(([href, title, copy]) => <article className={styles.editorialCard} key={href}><div><h3>{title}</h3><p>{copy}</p><Link className={styles.textLink} href={href}>Explore {title} →</Link></div></article>)}</div>
    </section>
    <section className={styles.section} aria-labelledby="catalogue-examples">
      <p className={styles.eyebrow}>Service robot examples</p>
      <h2 id="catalogue-examples">Browse service platforms</h2>
      <p className={styles.disclaimer}>Examples are a starting point. Ask us to confirm current availability, specifications and suitability before choosing a model.</p>
      <ProductCatalog />
    </section>
  </main>;
}
