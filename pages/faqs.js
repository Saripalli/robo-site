import Link from "next/link";
import { EditorialHero, PageMeta } from "../components/SpringleSolutions";
import styles from "../styles/SpringleHome.module.css";

const groups = [
  ["Assessment and trials", [
    ["What happens during a site fit assessment?", "We walk the site with your team, review the job, routes, surfaces, traffic and charging options, and tell you where a robot makes sense. If it’s not the right fit, we’ll say so."],
    ["Can we trial a robot before committing?", "Where a trial is practical, we agree the task, route and what success looks like, then test under normal operating conditions. Timing and terms are agreed upfront."],
    ["What can stop a robot from working at a site?", "Narrow routes, floor transitions, steep ramps, busy crossings, heavy or awkward loads and a lack of suitable charging can affect the fit. Lift and door integration is assessed separately."],
  ]],
  ["Springle Move and Clean", [
    ["Can a robot clear dishes during a busy service?", "It can do the carrying where the route and workload suit it. Staff normally load and unload the robot. We check tubs, loads, turnaround and how it fits into your existing clearing routine."],
    ["What kinds of commercial cleaning do you assess?", "Examples include scrubbing suitable hard floors, dry sweeping and routine carpet vacuuming. We check the surface, debris, traffic, scheduling and existing cleaning process before recommending a machine."],
    ["Does a cleaning robot replace our cleaning team?", "No. It may take on repeatable floor-cleaning work. Staff still handle tasks such as spot-cleaning, edges, spills and areas the robot cannot reach, depending on the site and machine."],
  ]],
  ["Rental, purchase and support", [
    ["How do we work with Springle?", "Start with a site fit assessment, choose Robot as a Service for managed rental, or buy the equipment outright. We agree what’s included before you commit."],
    ["What affects pricing?", "Pricing depends on the robot, number of units, deployment or integration requirements, and the service or rental terms. We quote against the scope rather than giving a one-size-fits-all price."],
    ["What’s included in Springle Care?", "Springle Care can cover planned maintenance, troubleshooting and repair coordination for Springle robots. Servicing frequency, support coverage and any parts costs depend on what we agree with you."],
    ["What should I do if a Springle robot stops or behaves unexpectedly?", "Follow your site and robot safety procedures first. Then contact Springle Care with the robot model, location and what you observed so we can help with the next step."],
  ]]
];

export default function FAQs() {
  return <main className={styles.editorial}>
    <PageMeta title="FAQs" description="Answers about Springle site assessments, robot trials, dish clearance, commercial cleaning, rental, purchase and maintenance." route="/faqs" />
    <EditorialHero label="Springle Robotics FAQs" title="Good questions before you start." intro="What to consider before trialling, renting, buying or servicing a robot for your site." />
    <div className={styles.section}>
      {groups.map(([group, qs]) => <section key={group} className={styles.faqGroup}><h2>{group}</h2>
        {qs.map(([question, answer]) => <details className={styles.faq} key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>)}
      <Link className={styles.cta} href="/?enquiry=assessment#consult">Ask about your site</Link>
    </div>
  </main>;
}
