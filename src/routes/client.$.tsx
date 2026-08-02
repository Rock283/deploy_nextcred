import { createFileRoute } from "@tanstack/react-router";
import { PortalModule } from "@/components/portal-module";
import { clientRegistry, hasClientModule } from "@/portals/client/registry";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["client"];
export const Route = createFileRoute("/client/$")({
  head: () => ({ meta: [{ title: `${meta.title} — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: RouteComp,
});

function RouteComp() {
  const { _splat } = Route.useParams() as { _splat: string };
  if (hasClientModule(_splat)) {
    const C = clientRegistry[_splat];
    return <C />;
  }
  return <PortalModule role="client" path={_splat} />;
}
