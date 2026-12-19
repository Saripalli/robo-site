import SolutionPage, { offerings } from "../components/SpringleSolutions";

export default SolutionPage;

export function getStaticPaths() {
  return { paths: Object.keys(offerings).map(offering => ({ params: { offering } })), fallback: false };
}
export function getStaticProps({ params }) {
  return { props: { offering: params.offering } };
}
