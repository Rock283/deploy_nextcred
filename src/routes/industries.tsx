import { createFileRoute } from "@tanstack/react-router";
import { PublicPage, CardGrid } from "@/components/public-page";
import { publicPages } from "@/lib/public-pages";

const data = publicPages["industries"];

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: `${data.title} — Nextcred Global` },
      { name: "description", content: data.subtitle },
      { property: "og:title", content: `${data.title} — Nextcred Global` },
      { property: "og:description", content: data.subtitle },
    ],
  }),
  component: () => (
    <PublicPage eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle}>
      <div className="space-y-14">
        {data.sections.map((s) => (
          <div key={s.heading}>
            <h2 className="mb-5 text-xl font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{s.heading}</h2>
            <CardGrid items={s.items} />
          </div>
        ))}
      </div>
    </PublicPage>
  ),
});
