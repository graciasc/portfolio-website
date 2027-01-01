const projects = [
  {
    slug: "fern-mortgage",
    number: "01",
    title: "Fern Mortgage",
    category: "Fintech · Product demo",
    description: "A guided mortgage demo that helps homebuyers estimate costs, compare sample lenders, and see what the path to pre-approval looks like.",
    features: ["Buyer interview and budget estimates", "Side-by-side illustrative mortgage offers", "Sample verification and pre-approval flows"],
    note: "Use made-up details in the demo. It does not check credit, contact lenders, or issue a pre-approval.",
    image: "/images/projects/fern.webp",
    imageAlt: "Fern Mortgage comparison homepage with a photo of a house and a Start comparing button.",
    url: "https://fern-mortgage.fly.dev/",
    action: "Open demo",
  },
  {
    slug: "rediscover-sports",
    number: "02",
    title: "Rediscover Sports",
    category: "Sports · Community",
    description: "Find pickup games near you, RSVP, and build a regular crew. Built for people who want to spend less time organizing and more time playing.",
    features: ["Discover and join nearby pickup games", "RSVP and check in on game day", "Stay connected with your squad and groups"],
    image: "/images/projects/rediscover.webp",
    imageAlt: "Rediscover Sports sign-in page over a photo of a pickleball player.",
    url: "https://rediscoversports.com/",
    action: "Open app",
  },
  {
    slug: "utah-quality-heating-cooling",
    number: "03",
    title: "Utah Quality Heating & Cooling",
    category: "Local business · HVAC",
    description: "A service website for a Northern Utah HVAC team, with a gallery of real installations, a clear service-area guide, and a quick way to request a quote.",
    features: ["Heating and cooling services on the Wasatch Front", "Gallery of completed installations", "Mobile-friendly quote and call links"],
    image: "/images/projects/uqhc.webp",
    imageAlt: "Utah Quality Heating & Cooling homepage with the headline Comfort, done right and a Get a Quote link.",
    url: "https://uqhc.fly.dev/v2",
    action: "Visit site",
  },
] as const;

export type Project = (typeof projects)[number];
export { projects };
export const projectImageSize = { width: 1200, height: 750 } as const;

export function projectPath(slug: Project["slug"]) {
  return `/v2/projects/${slug}`;
}
