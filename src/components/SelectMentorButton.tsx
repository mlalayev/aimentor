"use client";

export default function SelectMentorButton({ mentorId }: { mentorId: string }) {
  return (
    <button
      className="btn btn-primary"
      onClick={async () => {
        try {
          const res = await fetch("/api/select-mentor", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mentorId }),
          });
          if (!res.ok) throw new Error("Request failed");
          // Fallback: also set cookie client-side to ensure availability immediately after selection
          document.cookie = `mentorId=${encodeURIComponent(mentorId)}; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax`;
          // Navigate to topics landing (math) or keep current page
          window.location.href = "/topics/math";
        } catch (e) {
          alert("Could not select mentor. Please try again.");
        }
      }}
    >
      Select this mentor
    </button>
  );
}


