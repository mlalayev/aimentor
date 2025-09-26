import Link from "next/link";
import { notFound } from "next/navigation";
import { getSectionTopics } from "@/lib/topics";

type Params = { params: { section: string } };

export default function SectionPage({ params }: Params) {
  const section = params.section as "math" | "verbal";
  if (!["math", "verbal"].includes(section)) return notFound();
  const topics = getSectionTopics(section);
  return (
    <main className="stack">
      <div className="hero">
        <h1>{section === "math" ? "Math Topics" : "Verbal Topics"}</h1>
        <p>{section === "math" ? "Algebra, functions, ratios..." : "Main Idea, Evidence, Grammar..."}</p>
      </div>
      <ul className="list">
        {topics.map((t) => (
          <li key={t.slug} className="card row-between">
            <div>
              <div style={{ fontWeight: 600 }}>{t.title}</div>
              <div className="muted" style={{ fontSize: 13 }}>Slug: {t.slug}</div>
            </div>
            <Link className="btn" href={`/topics/${section}/${t.slug}`}>Open</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}


