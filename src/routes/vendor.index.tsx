import { createFileRoute } from "@tanstack/react-router";
import { PortalDashboard } from "@/components/portal-dashboard";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["vendor"];
export const Route = createFileRoute("/vendor/")({
  head: () => ({ meta: [{ title: `${meta.title} · Dashboard — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: () => <PortalDashboard role="vendor" />,
});
