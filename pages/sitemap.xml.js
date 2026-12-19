export default function Sitemap() {}

export async function getServerSideProps({ res }) {
  const baseUrl = "https://springlerobotics.com.au";

  const pages = [
    "",
    "/catalog",
    "/case-studies",
    "/case-studies/kikato-cafe",
    "/case-studies/robot-ready",
    "/case-studies/slope",
    "/case-studies/mall-marketing",
    "/case-studies/hosp",
    "/move",
    "/clean",
    "/care",
    "/faqs",
    "/press",
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${pages
      .map((page) => {
        return `
          <url>
            <loc>${baseUrl}${page}</loc>
          </url>
        `;
      })
      .join("")}
  </urlset>`;

  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}