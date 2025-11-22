export default function sitemap() {
  const base = 'http://localhost:3000'
  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/cart`, lastModified: new Date() },
    { url: `${base}/checkout`, lastModified: new Date() },
    { url: `${base}/profile`, lastModified: new Date() },
  ]
}