import Link from "next/link";
import { mentors } from "@/lib/data";
import MentorCard from "@/components/MentorCard";

export default function MentorsPage() {
  return (
    <main className="stack">
      <div className="hero">
        <h1>Mentors</h1>
        <p>Digital SAT Math and R&W mentors.</p>
      </div>
      <ul className="mentors-grid">
        {mentors.map((m) => (
          <MentorCard
            key={m.id}
            id={m.id}
            name={m.name}
            avatarUrl={m.avatarUrl}
            specialty={m.specialty}
            bio={m.bio}
            age={m.age}
            education={m.education}
            yearsTeaching={m.yearsTeaching}
            traits={m.traits}
          />
        ))}
      </ul>
    </main>
  );
}


