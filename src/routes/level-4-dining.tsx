import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/level-4-dining")({
  beforeLoad: () => {
    throw redirect({ to: "/level-4" });
  },
});
