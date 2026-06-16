import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/the-space")({
  beforeLoad: () => {
    throw redirect({ to: "/gallery" });
  },
});
