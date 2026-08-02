import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard, Users, Shield, Building2, UserCheck, Truck, Settings,
  FileText, BarChart3, Bell, ClipboardList, Search, CreditCard, Workflow,
  Package, Database, Activity, KeyRound, Mail, HardDrive, LifeBuoy,
  FileCheck2, Upload, Download, MessageSquare, Timer, Award, MapPin,
  Camera, FileSignature, Briefcase, GraduationCap, Home, Fingerprint,
  Gavel, Globe, ShieldAlert, Receipt, Inbox, ScrollText,
} from "lucide-react";

export type Role = "admin" | "client" | "candidate" | "employee" | "vendor";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}
export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const roleMeta: Record<Role, { title: string; color: string; short: string }> = {
  admin: { title: "Super Admin", color: "role-admin", short: "Monitoring & Control Center" },
  client: { title: "Client Portal", color: "role-client", short: "Create & track BGV requests" },
  candidate: { title: "Candidate Portal", color: "role-candidate", short: "Documents & consent" },
  employee: { title: "Verifier Portal", color: "role-employee", short: "Perform verifications" },
  vendor: { title: "Vendor Portal", color: "role-vendor", short: "Field verification partner" },
};

export const nav: Record<Role, NavGroup[]> = {
  admin: [
    { label: "Overview", items: [
      { label: "Dashboard", to: "/admin", icon: LayoutDashboard },
      { label: "Analytics", to: "/admin/analytics", icon: BarChart3 },
      { label: "System Health", to: "/admin/health", icon: Activity },
    ]},
    { label: "People & Access", items: [
      { label: "Users", to: "/admin/users", icon: Users },
      { label: "Roles & Permissions", to: "/admin/roles", icon: Shield },
      { label: "Clients", to: "/admin/clients", icon: Building2 },
      { label: "Employees", to: "/admin/employees", icon: UserCheck },
      { label: "Vendors", to: "/admin/vendors", icon: Truck },
      { label: "Candidates", to: "/admin/candidates", icon: Users },
    ]},
    { label: "Verification", items: [
      { label: "Workflow Builder", to: "/admin/workflows", icon: Workflow },
      { label: "Package Builder", to: "/admin/packages", icon: Package },
      { label: "Services", to: "/admin/services", icon: ClipboardList },
      { label: "Company Intelligence", to: "/admin/intelligence", icon: Search },
    ]},
    { label: "Operations", items: [
      { label: "Billing & Invoices", to: "/admin/billing", icon: CreditCard },
      { label: "Reports", to: "/admin/reports", icon: FileText },
      { label: "Notifications", to: "/admin/notifications", icon: Bell },
      { label: "Audit Logs", to: "/admin/audit", icon: ScrollText },
      { label: "API Management", to: "/admin/api", icon: KeyRound },
      { label: "Templates", to: "/admin/templates", icon: Mail },
      { label: "Storage", to: "/admin/storage", icon: HardDrive },
      { label: "Master Data", to: "/admin/master", icon: Database },
      { label: "Support", to: "/admin/support", icon: LifeBuoy },
      { label: "Settings", to: "/admin/settings", icon: Settings },
    ]},
  ],
  client: [
    { label: "Overview", items: [
      { label: "Dashboard", to: "/client", icon: LayoutDashboard },
      { label: "Analytics", to: "/client/analytics", icon: BarChart3 },
    ]},
    { label: "Requests", items: [
      { label: "Create BGV Request", to: "/client/requests/new", icon: FileCheck2 },
      { label: "Bulk Upload", to: "/client/requests/bulk", icon: Upload },
      { label: "Track Status", to: "/client/requests", icon: Timer },
      { label: "Packages & Services", to: "/client/packages", icon: Package },
    ]},
    { label: "Insights", items: [
      { label: "Company Intelligence", to: "/client/intelligence", icon: Search },
      { label: "Reports", to: "/client/reports", icon: FileText },
    ]},
    { label: "Account", items: [
      { label: "Billing & Invoices", to: "/client/billing", icon: CreditCard },
      { label: "API Usage", to: "/client/api", icon: KeyRound },
      { label: "Notifications", to: "/client/notifications", icon: Bell },
      { label: "Users", to: "/client/users", icon: Users },
      { label: "Settings", to: "/client/settings", icon: Settings },
    ]},
  ],
  candidate: [
    { label: "My Verification", items: [
      { label: "Dashboard", to: "/candidate", icon: LayoutDashboard },
      { label: "Profile", to: "/candidate/profile", icon: UserCheck },
      { label: "Timeline", to: "/candidate/timeline", icon: Timer },
    ]},
    { label: "Documents", items: [
      { label: "Identity Proof", to: "/candidate/documents/identity", icon: Fingerprint },
      { label: "Address Proof", to: "/candidate/documents/address", icon: Home },
      { label: "Education", to: "/candidate/documents/education", icon: GraduationCap },
      { label: "Employment", to: "/candidate/documents/employment", icon: Briefcase },
      { label: "Selfie & Face Match", to: "/candidate/documents/selfie", icon: Camera },
      { label: "Digital Consent", to: "/candidate/consent", icon: FileSignature },
    ]},
    { label: "Communication", items: [
      { label: "Queries", to: "/candidate/queries", icon: MessageSquare },
      { label: "Notifications", to: "/candidate/notifications", icon: Bell },
      { label: "Download Certificate", to: "/candidate/certificate", icon: Download },
      { label: "Settings", to: "/candidate/settings", icon: Settings },
    ]},
  ],
  employee: [
    { label: "Cases", items: [
      { label: "Dashboard", to: "/employee", icon: LayoutDashboard },
      { label: "Assigned", to: "/employee/cases/assigned", icon: Inbox },
      { label: "Pending", to: "/employee/cases/pending", icon: Timer },
      { label: "Completed", to: "/employee/cases/completed", icon: FileCheck2 },
    ]},
    { label: "Verifications", items: [
      { label: "Identity", to: "/employee/verify/identity", icon: Fingerprint },
      { label: "Document", to: "/employee/verify/document", icon: FileText },
      { label: "Education", to: "/employee/verify/education", icon: GraduationCap },
      { label: "Employment", to: "/employee/verify/employment", icon: Briefcase },
      { label: "Reference", to: "/employee/verify/reference", icon: MessageSquare },
      { label: "Address", to: "/employee/verify/address", icon: Home },
      { label: "Court / Criminal", to: "/employee/verify/court", icon: Gavel },
      { label: "Social Media", to: "/employee/verify/social", icon: Globe },
    ]},
    { label: "Operations", items: [
      { label: "Vendor Assignment", to: "/employee/vendors", icon: Truck },
      { label: "Reports", to: "/employee/reports", icon: FileText },
      { label: "Audit Trail", to: "/employee/audit", icon: ScrollText },
      { label: "Settings", to: "/employee/settings", icon: Settings },
    ]},
  ],
  vendor: [
    { label: "Field Work", items: [
      { label: "Dashboard", to: "/vendor", icon: LayoutDashboard },
      { label: "Assigned Requests", to: "/vendor/requests", icon: Inbox },
      { label: "Upload Proof", to: "/vendor/upload", icon: Upload },
      { label: "Geo-tagged Visits", to: "/vendor/visits", icon: MapPin },
    ]},
    { label: "Account", items: [
      { label: "Communications", to: "/vendor/messages", icon: MessageSquare },
      { label: "Invoices", to: "/vendor/invoices", icon: Receipt },
      { label: "Compliance", to: "/vendor/compliance", icon: ShieldAlert },
      { label: "Awards & KPI", to: "/vendor/kpi", icon: Award },
      { label: "Settings", to: "/vendor/settings", icon: Settings },
    ]},
  ],
};
