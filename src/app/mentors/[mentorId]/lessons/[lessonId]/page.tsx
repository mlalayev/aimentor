import { mentors } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import LessonPlayer from "@/components/LessonPlayer";

type Params = {
  params: { mentorId: string; lessonId: string };
};

export default function LessonPage({ params }: Params) {
  const mentor = mentors.find((m) => m.id === params.mentorId);
  if (!mentor) return notFound();
  const lesson = mentor.course.schedule.find((l) => l.id === params.lessonId);
  if (!lesson) return notFound();

  return (
    <main className="stack">
      <Link href={`/mentors/${mentor.id}`} className="btn btn-ghost">← Back to course</Link>
      <div className="card">
        <h1>{lesson.title}</h1>
      </div>
      <LessonPlayer lesson={lesson} />
    </main>
  );
}


