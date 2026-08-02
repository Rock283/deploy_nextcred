import { createFileRoute } from "@tanstack/react-router";
import { Shield, Building2, Users, Truck } from "lucide-react";
import { LoginShell } from "@/routes/login";

export const Route = createFileRoute("/login/admin")({
  head: () => ({
    meta: [
      { title: "Admin sign in — Nextcred Global" },
      { name: "description", content: "Administrator sign in for the Nextcred Global control center." },
    ],
  }),
  component: () => (
    <LoginShell
      role="admin"
      title="Admin control center"
      accent="role-admin"
      icon={Shield}
      subtitle="Every case, every client, every risk — in one command center."
      helper="Full visibility across workflows, packages, verifiers, vendors and the audit trail."
      otherLinks={[
        { label: "Client", href: "/login", icon: Building2 },
        { label: "Verifier", href: "/login/verifier", icon: Users },
        { label: "Vendor", href: "/login/vendor", icon: Truck },
      ]}
    />
  ),
});
