import { index, prefix, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/legacy-home.tsx"),
  route("home", "routes/home.tsx"),
  route("about", "routes/legacy-about.tsx"),
  route("resume", "routes/legacy-resume.tsx"),
  ...prefix("v2", [
    index("routes/_index.tsx"),
    route("about", "routes/about.tsx"),
    route("resume", "routes/resume.tsx"),
    route("projects/:slug", "routes/project.tsx"),
  ]),
  route("healthz", "routes/healthz.ts"),
] satisfies RouteConfig;
