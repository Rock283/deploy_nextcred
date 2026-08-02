import { createFileRoute } from "@tanstack/react-router";
import { PortalModule } from "@/components/portal-module";
import { vendorRegistry, hasVendorModule } from "@/portals/vendor/registry";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["vendor"];
export const Route = createFileRoute("/vendor/$")({
  head: () => ({ meta: [{ title: `${meta.title} — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: RouteComp,
});

function RouteComp() {
  const { _splat } = Route.useParams() as { _splat: string };
  if (hasVendorModule(_splat)) {
    const C = vendorRegistry[_splat];
    return <C />;
  }
  return <PortalModule role="vendor" path={_splat} />;
}
