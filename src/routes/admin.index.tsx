import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { roleMeta } from "@/lib/nav";

const meta = roleMeta["admin"];
export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: `${meta.title} · Dashboard — Nextcred Global` }, { name: "description", content: meta.short }] }),
  component: AdminDashboard,
});
