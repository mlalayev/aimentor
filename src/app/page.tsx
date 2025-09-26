import Link from "next/link";

export default function Home() {
  return (
    <main className="stack">
      <div className="hero">
        <h1>Digital SAT Prep</h1>
        <p>Prepare with AI mentors for Math and Reading & Writing.</p>
        <div style={{ marginTop: 16 }}>
          <Link href="/mentors" className="btn btn-primary">Browse mentors</Link>
          <span style={{ display: "inline-block", width: 8 }} />
          {/* Topics hidden from home per gating requirement */}
        </div>
      </div>
    </main>
  );
}
