import { createFileRoute } from "@tanstack/react-router";
import { PortalModule } from "@/components/portal-module";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["candidate"];
export const Route = createFileRoute("/candidate/$")({
  head: () => ({ meta: [{ title: `${meta.title} — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: RouteComp,
});

function RouteComp() {
  const { _splat } = Route.useParams() as { _splat: string };
  return <PortalModule role="candidate" path={_splat} />;
}
