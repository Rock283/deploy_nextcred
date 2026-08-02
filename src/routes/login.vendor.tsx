import { createFileRoute } from "@tanstack/react-router";
import { Truck, Building2, Shield, Users } from "lucide-react";
import { LoginShell } from "@/routes/login";

export const Route = createFileRoute("/login/vendor")({
  head: () => ({
    meta: [
      { title: "Vendor sign in — Nextcred Global" },
      { name: "description", content: "Field verification vendor sign in to accept, complete and upload proofs for assigned checks." },
    ],
  }),
  component: () => (
    <LoginShell
      role="vendor"
      title="Vendor field portal"
      accent="role-vendor"
      icon={Truck}
      subtitle="Accept jobs, capture geo-tagged proofs, and get paid faster."
      helper="Upload photos, signatures and OTP-verified reports directly from the field."
      otherLinks={[
        { label: "Client", href: "/login", icon: Building2 },
        { label: "Admin", href: "/login/admin", icon: Shield },
        { label: "Verifier", href: "/login/verifier", icon: Users },
      ]}
    />
  ),
});
