export default function sitemap() {
  const base = "https://www.greenpulsesolution.com";
  const routes = ["", "/about", "/services", "/blog", "/caseStudy", "/contact"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
