import Link from "next/link";
import { mentors } from "@/lib/data";
import { notFound } from "next/navigation";
import SelectMentorButton from "@/components/SelectMentorButton";

type Params = {
  params: { mentorId: string };
};

export default function MentorDetailPage({ params }: Params) {
  const mentor = mentors.find((m) => m.id === params.mentorId);
  if (!mentor) return notFound();

  const lessons = mentor.course.schedule.sort((a, b) => a.dayIndex - b.dayIndex);

  return (
    <main className="stack">
      <Link href="/mentors" className="btn btn-ghost">← Back</Link>
      <div className="card">
        <h1>{mentor.name}</h1>
        <div className="badge" style={{ marginTop: 6 }}>{mentor.specialty}</div>
        <p className="muted" style={{ marginTop: 8 }}>{mentor.bio}</p>
        <div className="muted" style={{ marginTop: 6, fontSize: 13 }}>
          {mentor.age ? `Yaş: ${mentor.age} · ` : ""}{mentor.education} {mentor.yearsTeaching ? `· ${mentor.yearsTeaching} il müəllimlik` : ""}
        </div>
        {mentor.traits && mentor.traits.length > 0 && (
          <div className="row" style={{ marginTop: 8, flexWrap: "wrap" as any }}>
            {mentor.traits.map((t, i) => (
              <span key={i} className="badge">{t}</span>
            ))}
          </div>
        )}
        <div className="row" style={{ marginTop: 12 }}>
          <SelectMentorButton mentorId={mentor.id} />
        </div>
      </div>
      <div className="card">
        <h2>{mentor.course.title}</h2>
        <ol className="list" style={{ marginTop: 8 }}>
          {lessons.map((lesson) => (
            <li key={lesson.id} className="row-between" style={{ borderTop: "1px solid var(--card-border)", paddingTop: 12 }}>
              <div>{lesson.title}</div>
              <Link href={`/mentors/${mentor.id}/lessons/${lesson.id}`} className="btn">
                Start lesson
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}


