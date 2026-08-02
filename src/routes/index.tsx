import { createFileRoute } from "@tanstack/react-router";
import {
  Zap, Globe, FileCheck2, Search, Workflow, BarChart3, Lock,
  ArrowRight, CheckCircle2, Users, Truck, UserCheck, Fingerprint,
  GraduationCap, Briefcase, Home, Gavel, Award, Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nextcred Global — Enterprise Background Verification & Company Intelligence" },
      { name: "description", content: "The unified BGV platform for HR teams, MNCs, banks and recruiters. Automate identity, education, employment, court and address checks with AI risk scoring." },
    ],
  }),
  component: Landing,
});

const services = [
  { icon: Fingerprint, name: "Identity Verification", desc: "PAN, Aadhaar, Passport, DL with liveness & face match." },
  { icon: FileCheck2, name: "Document Verification", desc: "OCR + tamper detection across 100+ document types." },
  { icon: Home, name: "Address Verification", desc: "Physical + digital, geo-tagged vendor visits." },
  { icon: GraduationCap, name: "Education Verification", desc: "Direct university & board integrations." },
  { icon: Briefcase, name: "Employment Verification", desc: "Prior employer, EPFO, UAN, salary slips." },
  { icon: Gavel, name: "Court & Criminal", desc: "District, high & supreme court records, police." },
  { icon: Globe, name: "Global Watchlists", desc: "OFAC, UN, Interpol, PEP, sanctions & adverse media." },
  { icon: Search, name: "Company Intelligence", desc: "GST, MCA, ROC, financials, risk & compliance." },
];

const industries = [
  { name: "IT & ITES", stat: "40k+ hires/mo" },
  { name: "Banking & NBFC", stat: "KYC + BGV" },
  { name: "Healthcare", stat: "License checks" },
  { name: "Gig & Delivery", stat: "Rapid onboarding" },
  { name: "Manufacturing", stat: "Field verifications" },
  { name: "Staffing & RPO", stat: "Bulk pipelines" },
];



function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <PublicNav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-mesh opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-6 md:pt-28 lg:pt-32">
          <div className="mx-auto max-w-3xl text-center text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> AI-powered BGV & Company Intelligence
            </div>
            <h1 className="mt-5 text-balance font-bold leading-[1.05] tracking-tight" style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(2.25rem, 5vw, 4rem)" }}>
              One platform for every background check your enterprise needs.
            </h1>
            <p className="mt-5 text-lg text-white/80">
              Nextcred Global unifies candidate onboarding, verifier operations, vendor field work and client reporting — with a complete audit trail on every case.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="/login" className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-primary shadow-glow hover:bg-white/90">
                Sign in <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/services" className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10">
                Explore services
              </a>
            </div>
            <dl className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6 text-white/90">
              <div><dt className="text-2xl font-bold">99.4%</dt><dd className="text-xs text-white/70">Accuracy</dd></div>
              <div><dt className="text-2xl font-bold">4h</dt><dd className="text-xs text-white/70">Median TAT</dd></div>
              <div><dt className="text-2xl font-bold">1,200+</dt><dd className="text-xs text-white/70">Enterprises</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* TRUSTED / STATS */}
      <section className="border-y border-border bg-muted/30 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground md:px-6">
          <span>SOC 2 Type II</span><span>ISO 27001</span><span>GDPR</span><span>DPDP</span><span>NAPBS Ready</span><span>PCI DSS</span>
        </div>
      </section>

      {/* SERVICES */}
      <Section eyebrow="Services" title="Every verification, one workflow" subtitle="Compose packages from 20+ modular checks. Run them concurrently with policy-driven routing.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.name} className="group rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elegant">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{s.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>




      {/* INDUSTRIES */}
      <Section eyebrow="Industries" title="Built for scale, tuned for your sector">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <div key={i.name} className="flex items-center justify-between rounded-lg border border-border bg-card px-5 py-4">
              <div><div className="font-semibold">{i.name}</div><div className="text-xs text-muted-foreground">{i.stat}</div></div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </Section>

      {/* WORKFLOW */}
      <section className="border-y border-border bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Eyebrow>Workflow</Eyebrow>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            From request to report — automated end-to-end
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {[
              { i: FileCheck2, t: "Client creates request" },
              { i: UserCheck, t: "Candidate consents & uploads" },
              { i: Users, t: "Employee verifies" },
              { i: Truck, t: "Vendor field visit" },
              { i: BarChart3, t: "AI risk scoring" },
              { i: Award, t: "Signed report" },
            ].map((s, idx) => (
              <div key={s.t} className="relative rounded-xl border border-border bg-card p-4 shadow-card">
                <div className="text-xs font-semibold text-muted-foreground">Step {idx + 1}</div>
                <s.i className="mt-2 h-6 w-6 text-primary" />
                <div className="mt-2 text-sm font-medium">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <Section eyebrow="Platform" title="Enterprise-grade by default">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Workflow, t: "Visual workflow builder", d: "Configure per-client packages & SLAs." },
            { i: Lock, t: "Zero-trust security", d: "SSO, SCIM, RBAC, field-level encryption." },
            { i: BarChart3, t: "Real-time analytics", d: "TAT, funnel, risk & revenue insights." },
            { i: Zap, t: "REST + Webhooks", d: "Ship BGV inside your ATS in a day." },
          ].map((f) => (
            <div key={f.t} className="rounded-xl border border-border bg-card p-5 shadow-card">
              <f.i className="h-5 w-5 text-accent" />
              <h3 className="mt-3 font-semibold">{f.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TALK TO SALES — modern split layout */}
      <section className="mx-auto max-w-7xl px-4 pb-24 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elegant">
          <div className="pointer-events-none absolute inset-0 bg-gradient-mesh opacity-30" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-0 lg:grid-cols-5">
            <div className="lg:col-span-3 p-10 md:p-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                Sales team online · avg reply 12 min
              </div>
              <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                Let's design a verification workflow<br className="hidden md:inline" /> tailored to your hiring engine.
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                A 20-minute call with a solutions architect. We'll map your packages, SLAs, ATS integrations and pricing — no slides, live product.
              </p>
              <ul className="mt-6 grid gap-2.5 text-sm sm:grid-cols-2">
                {[
                  "Live product walkthrough",
                  "Custom package design",
                  "ATS & HRIS integration plan",
                  "Volume-based pricing",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-success" /> {f}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="/contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-95">
                  Book a demo <ArrowRight className="h-4 w-4" />
                </a>
                <a href="/login" className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold hover:bg-muted">
                  Try the console
                </a>
                <span className="ml-1 text-xs text-muted-foreground">No credit card required</span>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-border pt-6 text-xs text-muted-foreground">
                <div><span className="text-lg font-bold text-foreground">1,200+</span> enterprises</div>
                <div><span className="text-lg font-bold text-foreground">99.4%</span> accuracy</div>
                <div><span className="text-lg font-bold text-foreground">4h</span> median TAT</div>
              </div>
            </div>
            <div className="relative lg:col-span-2 border-t border-border p-8 md:p-10 lg:border-l lg:border-t-0">
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Meet your team</div>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    { i: "AR", c: "#3B82F6" }, { i: "SM", c: "#8B5CF6" }, { i: "NK", c: "#10B981" },
                  ].map((a) => (
                    <div key={a.i} className="grid h-10 w-10 place-items-center rounded-full border-2 border-card text-xs font-bold text-white" style={{ backgroundColor: a.c }}>{a.i}</div>
                  ))}
                </div>
                <div className="text-sm"><div className="font-semibold">Solutions team</div><div className="text-xs text-muted-foreground">India · SEA · MENA</div></div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="rounded-xl border border-border bg-background/70 p-4 backdrop-blur">
                  <div className="text-xs font-semibold text-muted-foreground">Company size</div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                    {["1–50", "51–500", "501–5k", "5k+"].map((s, i) => (
                      <button key={s} className={`rounded-md border px-2 py-1.5 ${i === 2 ? "border-primary bg-primary/10 text-primary" : "border-border bg-card"}`}>{s}</button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-background/70 p-4 backdrop-blur">
                  <div className="text-xs font-semibold text-muted-foreground">Estimated monthly checks</div>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-2xl font-bold">2,500</span><span className="text-xs text-muted-foreground">/month</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full w-3/5 rounded-full bg-primary" /></div>
                </div>
                <a href="/contact" className="flex items-center justify-between rounded-xl border border-border bg-background/70 p-4 backdrop-blur hover:bg-muted">
                  <div><div className="text-sm font-semibold">Talk to sales</div><div className="text-xs text-muted-foreground">sales@nextcredglobal.com · +91 80 4718 2200</div></div>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      <PublicFooter />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">{children}</div>;
}
function Section({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <div className="mb-10 max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{title}</h2>
        {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function PublicNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 md:px-6">
        <a href="/" className="flex items-center gap-2 font-bold">
          <div className="grid h-8 w-8 place-items-center rounded-md bg-gradient-primary text-white">N</div>
          <span style={{ fontFamily: "Space Grotesk, sans-serif" }}>Nextcred Global</span>
        </a>
        <nav className="ml-auto hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="/services" className="hover:text-foreground">Services</a>
          <a href="/industries" className="hover:text-foreground">Industries</a>
          <a href="/pricing" className="hover:text-foreground">Pricing</a>
          <a href="/api" className="hover:text-foreground">API</a>
          <a href="/blog" className="hover:text-foreground">Blog</a>
          <a href="/contact" className="hover:text-foreground">Contact</a>
        </nav>
        <a href="/login" className="ml-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Sign in</a>
      </div>
    </header>
  );
}
function PublicFooter() {
  const cols = [
    { t: "Product", l: [["Services","/services"],["Industries","/industries"],["Pricing","/pricing"],["API","/api"]] },
    { t: "Company", l: [["About","/about"],["Careers","/careers"],["Blog","/blog"],["Contact","/contact"]] },
    { t: "Legal", l: [["Privacy","/privacy"],["Terms","/terms"],["FAQs","/faqs"]] },
  ] as const;
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 md:px-6">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-gradient-primary text-white">N</div>
            <span style={{ fontFamily: "Space Grotesk, sans-serif" }}>Nextcred Global</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Enterprise BGV & Company Intelligence, unified.</p>
        </div>
        {cols.map((c) => (
          <div key={c.t}>
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{c.t}</div>
            <ul className="mt-3 space-y-2 text-sm">
              {c.l.map(([label, href]) => (
                <li key={href}><a href={href} className="hover:text-primary">{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Nextcred Global. All rights reserved.</div>
    </footer>
  );
}
