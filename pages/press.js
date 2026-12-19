import Image from "next/image";
import { EditorialHero, PageMeta } from "../components/SpringleSolutions";
import styles from "../styles/SpringleHome.module.css";

const coverage = [
  {
    title: "Interview with tech entrepreneur Shynithha Shyamsunder",
    label: "Empowered BWB • April 2026",
    href: "https://empoweredbwb.com/2026/04/13/interview-with-tech-entrepreneur-shynitha/",
    action: "Read the interview",
  },
  {
    title: "Springle Robotics in action",
    label: "Instagram • 2026",
    href: "https://www.instagram.com/p/DPVtBTfj-hd/",
    action: "Watch on Instagram",
  },
];

const council = "https://www.liverpool.nsw.gov.au/council/Media/media-releases/december-2026/liverpools-schoolkids-go-robotic";

export default function Press() {
  return <main className={styles.editorial}>
    <PageMeta title="Press & Events" description="News and events from Springle Robotics, including our service robot showcase at Amazon RoboLeaders in Liverpool." route="/press" />
    <EditorialHero label="Press & Events" title="Springle out in the world." intro="See where we’re demonstrating service robots, sharing what we’ve learned and meeting the people curious about what robots can do." />
    <section className={styles.section} aria-labelledby="roboleaders">
      <p className={styles.eyebrow}>Event showcase · Liverpool Powerhouse · December 2026</p>
      <h2 id="roboleaders">Springle Robotics at Amazon RoboLeaders</h2>
      <div className={styles.editorialGrid}>
        <article className={styles.editorialCard}>
          <figure>
            <Image src="/springle-roboleaders-showcase.jpg" alt="Springle Robotics founder Shynithha Shyamsunder beside a service robot" width={1200} height={900} style={{aspectRatio:"4 / 3", objectFit:"cover", objectPosition:"50% 34%"}} />
          </figure>
          <div><h3>What can a service robot do?</h3>
            <p>We exhibited at Amazon RoboLeaders at Liverpool Powerhouse to show how service robots can help with everyday work, like carrying orders and clearing dishes, so staff can spend more time with guests.</p>
          </div>
        </article>
        <article className={styles.editorialCard}>
          <figure>
            <Image src="/springle-roboleaders-event-sign.jpg" alt="Amazon RoboLeaders welcome display at Liverpool Powerhouse" width={1200} height={900} style={{aspectRatio:"4 / 3", objectFit:"cover"}} />
          </figure>
          <div><h3>A hands-on introduction to robotics</h3>
            <p>The event brought Year 7 and 8 students from south-west Sydney face to face with robotics. Thank you to the organisers and everyone who stopped by our stand to ask questions and see a service robot up close.</p>
            <a className={styles.textLink} href={council}>Read Liverpool City Council’s event recap →</a>
          </div>
        </article>
      </div>
    </section>
    <section className={styles.process} aria-labelledby="booth-concept"><div className={styles.section}>
      <p className={styles.eyebrow}>Design concept</p>
      <h2 id="booth-concept">A Springle booth concept</h2>
      <div className={styles.editorialGrid}>
        <figure className={styles.editorialCard} style={{maxWidth:520}}>
          <Image src="/springle-booth-concept.jpg" alt="Concept rendering of Springle Move and Clean banners with three illustrative robots" width={900} height={1200} style={{display:"block",width:"100%",height:"auto"}} />
        </figure>
        <p className={styles.disclaimer}>This digitally edited concept imagines a Springle Move and Clean showcase. It is not a photo of the actual RoboLeaders stand. The robots are illustrative, not models listed for sale.</p>
      </div>
    </div></section>
    <section className={styles.section} aria-labelledby="media-coverage">
      <p className={styles.eyebrow}>In the media</p><h2 id="media-coverage">More from Springle</h2>
      <div className={styles.editorialGrid}>
        {coverage.map(item => <article className={styles.editorialCard} key={item.href}><div>
          <p className={styles.eyebrow}>{item.label}</p><h3>{item.title}</h3>
          <a className={styles.textLink} href={item.href}>{item.action} →</a>
        </div></article>)}
      </div>
    </section>
  </main>;
}
