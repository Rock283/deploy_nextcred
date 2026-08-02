// Mock data for admin modules

export interface ClientRecord {
  id: string;
  name: string;
  industry: string;
  logo: string; // initials color
  color: string;
  status: "Active" | "Trial" | "Paused";
  cases: number;
  spend: string;
  onboarded: string;
  contact: { name: string; email: string; phone: string };
  packages: string[];
  sla: string;
  tat: string;
  accuracy: string;
  risk: number;
  pipeline: { stage: string; count: number }[];
  recent: { id: string; candidate: string; stage: string; status: string; tone: string; time: string }[];
}

const stages = ["Identity", "Document", "Address", "Education", "Employment", "Reference", "Court", "Report"];
const statuses = [
  { s: "In Progress", t: "info" }, { s: "Completed", t: "success" },
  { s: "Awaiting", t: "warning" }, { s: "Discrepancy", t: "destructive" },
];

function makeRecent(seed: number) {
  const names = ["Anaya Sharma", "Rahul Verma", "Priya Nair", "Vikram Joshi", "Meera Patel", "Arjun Reddy"];
  return names.map((n, i) => ({
    id: `BGV-${24000 + seed * 13 + i}`,
    candidate: n,
    stage: stages[(seed + i) % stages.length],
    status: statuses[(i + seed) % 4].s,
    tone: statuses[(i + seed) % 4].t,
    time: `${(i + 1) * (seed % 5 + 2)}m ago`,
  }));
}

export const clients: ClientRecord[] = [
  {
    id: "CLI-1001", name: "Acme Technologies", industry: "IT & ITES", logo: "AT", color: "#3B82F6",
    status: "Active", cases: 1284, spend: "₹42.8L", onboarded: "Jan 2024",
    contact: { name: "Nandini Rao", email: "nandini@acmetech.io", phone: "+91 98450 12233" },
    packages: ["Standard BGV", "Executive Deep Dive"],
    sla: "48h", tat: "3.9h", accuracy: "99.4%", risk: 4,
    pipeline: [{ stage: "Initiated", count: 92 }, { stage: "Docs", count: 84 }, { stage: "Verify", count: 72 }, { stage: "Vendor", count: 41 }, { stage: "Signed", count: 68 }],
    recent: makeRecent(1),
  },
  {
    id: "CLI-1002", name: "Meridian Bank", industry: "Banking & NBFC", logo: "MB", color: "#8B5CF6",
    status: "Active", cases: 892, spend: "₹58.1L", onboarded: "Mar 2023",
    contact: { name: "Rakesh Menon", email: "r.menon@meridian.bank", phone: "+91 98671 90210" },
    packages: ["KYC + AML", "Executive Deep Dive", "Global Watchlist"],
    sla: "24h", tat: "5.2h", accuracy: "99.7%", risk: 9,
    pipeline: [{ stage: "Initiated", count: 68 }, { stage: "Docs", count: 61 }, { stage: "Verify", count: 55 }, { stage: "Vendor", count: 29 }, { stage: "Signed", count: 51 }],
    recent: makeRecent(2),
  },
  {
    id: "CLI-1003", name: "Northwind Hospitals", industry: "Healthcare", logo: "NH", color: "#10B981",
    status: "Trial", cases: 128, spend: "₹4.2L", onboarded: "May 2026",
    contact: { name: "Dr. Aisha Bhat", email: "aisha.bhat@northwind.care", phone: "+91 90192 43301" },
    packages: ["Medical License Verification"],
    sla: "72h", tat: "8.1h", accuracy: "98.9%", risk: 2,
    pipeline: [{ stage: "Initiated", count: 22 }, { stage: "Docs", count: 18 }, { stage: "Verify", count: 14 }, { stage: "Vendor", count: 6 }, { stage: "Signed", count: 12 }],
    recent: makeRecent(3),
  },
  {
    id: "CLI-1004", name: "Zephyr Logistics", industry: "Gig & Delivery", logo: "ZL", color: "#F59E0B",
    status: "Active", cases: 3402, spend: "₹31.5L", onboarded: "Aug 2024",
    contact: { name: "Ismail Khan", email: "ismail@zephyr.run", phone: "+91 99012 44821" },
    packages: ["Rapid Onboarding", "Address + Identity"],
    sla: "4h", tat: "1.8h", accuracy: "98.2%", risk: 12,
    pipeline: [{ stage: "Initiated", count: 210 }, { stage: "Docs", count: 188 }, { stage: "Verify", count: 172 }, { stage: "Vendor", count: 61 }, { stage: "Signed", count: 165 }],
    recent: makeRecent(4),
  },
  {
    id: "CLI-1005", name: "Ironforge Manufacturing", industry: "Manufacturing", logo: "IM", color: "#EF4444",
    status: "Active", cases: 512, spend: "₹18.3L", onboarded: "Nov 2024",
    contact: { name: "Sundar Iyer", email: "sundar@ironforge.co", phone: "+91 99404 55112" },
    packages: ["Blue-collar Standard", "Address Verification"],
    sla: "36h", tat: "6.4h", accuracy: "99.1%", risk: 3,
    pipeline: [{ stage: "Initiated", count: 41 }, { stage: "Docs", count: 38 }, { stage: "Verify", count: 32 }, { stage: "Vendor", count: 22 }, { stage: "Signed", count: 29 }],
    recent: makeRecent(5),
  },
  {
    id: "CLI-1006", name: "Vanta Staffing", industry: "Staffing & RPO", logo: "VS", color: "#06B6D4",
    status: "Paused", cases: 214, spend: "₹6.7L", onboarded: "Feb 2025",
    contact: { name: "Neha Kapoor", email: "neha@vanta.hr", phone: "+91 98111 22400" },
    packages: ["Standard BGV"],
    sla: "48h", tat: "4.4h", accuracy: "99.0%", risk: 1,
    pipeline: [{ stage: "Initiated", count: 12 }, { stage: "Docs", count: 10 }, { stage: "Verify", count: 8 }, { stage: "Vendor", count: 3 }, { stage: "Signed", count: 7 }],
    recent: makeRecent(6),
  },
];

export const activeCases = clients.flatMap((c) =>
  c.recent.slice(0, 2).map((r) => ({ ...r, client: c.name, clientId: c.id, clientColor: c.color }))
);
