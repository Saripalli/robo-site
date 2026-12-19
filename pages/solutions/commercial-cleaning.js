// Preserve the existing public URL while directing visitors to the current offering.
export function getServerSideProps() {
  return { redirect: { destination: "/clean", permanent: true } };
}
export default function LegacySolution() { return null; }
