import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("/home", "routes/home.tsx"),
  route("/profile", "routes/profile.tsx", [
    route("highlights", "routes/profile.highlights.tsx", [
      route(":id", "routes/profile.highlights.$id.tsx"),
    ]),
    route("posts/grid", "routes/profile.posts.grid.tsx"),
    route("reels/grid", "routes/profile.reels.grid.tsx"),
    route("tagged/grid", "routes/profile.tagged.grid.tsx"),
  ]),
] satisfies RouteConfig;
