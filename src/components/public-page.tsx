import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PublicNav() {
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

export function PublicFooter() {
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
        <FooterCol title="Product" links={[["Services","/services"],["Industries","/industries"],["Pricing","/pricing"],["API","/api"]]} />
        <FooterCol title="Company" links={[["About","/about"],["Careers","/careers"],["Blog","/blog"],["Contact","/contact"]]} />
        <FooterCol title="Legal" links={[["Privacy","/privacy"],["Terms","/terms"],["FAQs","/faqs"]]} />
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Nextcred Global. All rights reserved.</div>
    </footer>
  );
}
function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</div>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map(([l, h]) => <li key={h}><a href={h} className="hover:text-primary">{l}</a></li>)}
      </ul>
    </div>
  );
}

export function PublicPage({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicNav />
      <section className="relative overflow-hidden border-b border-border bg-muted/30">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
          <a href="/" className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="h-3 w-3" /> Back to home</a>
          <div className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</div>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>}
        </div>
      </section>
      <main className="mx-auto max-w-7xl px-4 py-14 md:px-6">{children}</main>
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-10 md:px-6">
          <div>
            <div className="text-lg font-semibold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>See Nextcred Global in action</div>
            <div className="text-sm text-muted-foreground">Launch the console or book a 20-minute walkthrough.</div>
          </div>
          <div className="flex gap-2">
            <a href="/login" className="inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Launch console <ArrowRight className="h-4 w-4" /></a>
            <a href="/contact" className="inline-flex items-center gap-1 rounded-md border border-input bg-background px-4 py-2 text-sm font-semibold">Contact sales</a>
          </div>
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}

export function CardGrid({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-semibold">{i.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{i.desc}</p>
        </div>
      ))}
    </div>
  );
}
