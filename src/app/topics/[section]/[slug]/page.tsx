import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopic } from "@/lib/topics";
import LessonPlayer from "../../../../components/TopicPlayer";
import TopicPlayer from "@/components/TopicPlayer";

type Params = { params: { section: string; slug: string } };

export default function TopicPage({ params }: Params) {
  const section = params.section as "math" | "verbal";
  if (!["math", "verbal"].includes(section)) return notFound();
  const topic = getTopic(section, params.slug);
  if (!topic) return notFound();

  // adapt TopicContent to Lesson shape expected by LessonPlayer
  const lesson = topic.script
    ? {
        id: `${section}-${topic.slug}`,
        title: topic.title,
        dayIndex: 0,
        script: topic.script,
        preQuiz: topic.preQuiz,
      }
    : null;

  return (
    <main className="stack">
      <Link href={`/topics/${section}`} className="btn btn-ghost">← Back</Link>
      <div className="card">
        <h1>{topic.title}</h1>
        {topic.summary && <p className="muted" style={{ marginTop: 6 }}>{topic.summary}</p>}
      </div>
      {topic.sections && topic.sections.length > 0 ? (
        <TopicPlayer topic={topic} />
      ) : (
        lesson && <LessonPlayer lesson={lesson} />
      )}
    </main>
  );
}


