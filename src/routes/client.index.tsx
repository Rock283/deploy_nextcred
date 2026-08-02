import { createFileRoute } from "@tanstack/react-router";
import { PortalDashboard } from "@/components/portal-dashboard";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["client"];
export const Route = createFileRoute("/client/")({
  head: () => ({ meta: [{ title: `${meta.title} · Dashboard — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: () => <PortalDashboard role="client" />,
});
