export default function sitemap() {
  const lastModified = new Date();
  return [
    {
      url: "https://sabbella-laharika-portfolio.vercel.app",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://sabbella-laharika-portfolio.vercel.app/projects",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
