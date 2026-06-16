import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/level-5-events")({
  beforeLoad: () => {
    throw redirect({ to: "/level-5" });
  },
});
