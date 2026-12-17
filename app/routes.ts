import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("karya/:slug", "routes/project-detail.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
