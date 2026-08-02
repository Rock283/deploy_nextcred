import { createFileRoute } from "@tanstack/react-router";
import { PortalModule } from "@/components/portal-module";
import { verifierRegistry, hasVerifierModule } from "@/portals/verifier/registry";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["employee"];
export const Route = createFileRoute("/employee/$")({
  head: () => ({ meta: [{ title: `${meta.title} — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: RouteComp,
});

function RouteComp() {
  const { _splat } = Route.useParams() as { _splat: string };
  if (hasVerifierModule(_splat)) {
    const C = verifierRegistry[_splat];
    return <C />;
  }
  return <PortalModule role="employee" path={_splat} />;
}
