import { createFileRoute } from "@tanstack/react-router";
import { Users, Building2, Shield, Truck } from "lucide-react";
import { LoginShell } from "@/routes/login";

export const Route = createFileRoute("/login/verifier")({
  head: () => ({
    meta: [
      { title: "Verifier sign in — Nextcred Global" },
      { name: "description", content: "Employee/Verifier sign in to work BGV cases end-to-end." },
    ],
  }),
  component: () => (
    <LoginShell
      role="employee"
      title="Verifier workspace"
      accent="role-employee"
      icon={Users}
      subtitle="Work every case end-to-end with a policy-driven queue."
      helper="Review documents, dispatch vendors, resolve discrepancies and publish signed reports."
      otherLinks={[
        { label: "Client", href: "/login", icon: Building2 },
        { label: "Admin", href: "/login/admin", icon: Shield },
        { label: "Vendor", href: "/login/vendor", icon: Truck },
      ]}
    />
  ),
});
