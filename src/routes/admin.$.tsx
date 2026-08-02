import { createFileRoute } from "@tanstack/react-router";
import { PortalModule } from "@/components/portal-module";
import { AdminModule, hasAdminModule } from "@/components/admin/admin-modules";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["admin"];
export const Route = createFileRoute("/admin/$")({
  head: () => ({ meta: [{ title: `${meta.title} — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: RouteComp,
});

function RouteComp() {
  const { _splat } = Route.useParams() as { _splat: string };
  if (hasAdminModule(_splat)) return <AdminModule path={_splat} />;
  return <PortalModule role="admin" path={_splat} />;
}

