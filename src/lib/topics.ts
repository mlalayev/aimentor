import fs from "fs";
import path from "path";

export type TopicMeta = { slug: string; title: string; order?: number };
export type TopicQuiz = { id: string; question: string; answers: string[]; correctIndex: number };

export type TopicSection = {
  sectionTitle: string;
  script: string;
  quiz?: TopicQuiz[];
  examples?: { prompt: string; steps: string[] }[];
};

export type TopicContent = {
  slug: string;
  title: string;
  summary?: string;
  // legacy single-script topics can use this
  script?: string;
  // new structured sections
  sections?: TopicSection[];
  preQuiz: TopicQuiz[];
};

const contentRoot = path.join(process.cwd(), "src", "content");

export function getSectionTopics(section: "math" | "verbal"): TopicMeta[] {
  const file = path.join(contentRoot, section, "topics.json");
  const buf = fs.readFileSync(file, "utf-8");
  const data = JSON.parse(buf) as TopicMeta[];
  return data.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function getTopic(section: "math" | "verbal", slug: string): TopicContent | null {
  const file = path.join(contentRoot, section, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  const buf = fs.readFileSync(file, "utf-8");
  const raw = JSON.parse(buf) as TopicContent;
  // Normalize potential string indices in quizzes to numbers
  const normalizeQuiz = (q?: TopicQuiz[]) =>
    (q ?? []).map((qq) => ({
      ...qq,
      correctIndex: typeof (qq as any).correctIndex === "string" ? parseInt((qq as any).correctIndex, 10) : qq.correctIndex,
    }));

  const normalized: TopicContent = {
    ...raw,
    preQuiz: normalizeQuiz(raw.preQuiz),
    sections: raw.sections?.map((s) => ({
      ...s,
      quiz: normalizeQuiz(s.quiz),
    })),
  };

  return normalized;
}


