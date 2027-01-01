import type { MetaDescriptor } from "react-router";

const site = "https://portfolio-website-9-paiq.fly.dev";

export function pageMeta({ title, description, path, image }: {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string; width: number; height: number };
}): MetaDescriptor[] {
  const url = `${site}${path}`;

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    ...(image ? [
      { property: "og:image", content: `${site}${image.src}` },
      { property: "og:image:alt", content: image.alt },
      { property: "og:image:width", content: String(image.width) },
      { property: "og:image:height", content: String(image.height) },
      { name: "twitter:card", content: "summary_large_image" },
    ] : []),
  ];
}
