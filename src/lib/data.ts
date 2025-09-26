import { Mentor } from "./types";

export const mentors: Mentor[] = [
  {
    id: "murad-lalayev",
    name: "Murad Lalayev",
    avatarUrl: "/vercel.svg",
    specialty: "Digital SAT Math",
    bio: "Cheerful, humorous, explains in simple terms.",
    age: 23,
    education: "Riga Technical University, Computer Science (BSc)",
    yearsTeaching: 3,
    traits: ["şən", "zarafatcıl", "səbirli"],
    course: {
      id: "murad-sat-math",
      title: "Digital SAT Math - Murad's plan",
      description: "Algebra, functions, geometry and shortcuts.",
      schedule: [
        { id: "murad-m1", title: "Day 1: Linear equations", dayIndex: 0, script: "Intro to linear equations and quick methods.", preQuiz: [] },
        { id: "murad-m2", title: "Day 2: Quadratic functions", dayIndex: 1, script: "Parabola basics and transformations.", preQuiz: [ { id: "mq1", question: "How does y = x^2 + k shift?", answers: ["no shift", "up/down", "left/right", "color"], correctIndex: 1 } ] },
      ],
    },
  },
  {
    id: "ayla-mammadova",
    name: "Ayla Məmmədova",
    avatarUrl: "/next.svg",
    specialty: "Digital SAT Reading & Writing",
    bio: "Precise and structured explanations, result-oriented.",
    age: 26,
    education: "ADA University, English Studies",
    yearsTeaching: 4,
    traits: ["detallı", "motivasiyaedici"],
    course: {
      id: "ayla-sat-rw",
      title: "Digital SAT R&W - Ayla's plan",
      description: "Passage analysis, evidence and grammar rules.",
      schedule: [
        { id: "ayla-r1", title: "Day 1: Main idea", dayIndex: 0, script: "Strategies to find the passage's message.", preQuiz: [] },
        { id: "ayla-r2", title: "Day 2: Evidence selection", dayIndex: 1, script: "Steps to pick the correct citation.", preQuiz: [ { id: "aq1", question: "What is main idea?", answers: ["detail", "author's purpose", "core message", "example"], correctIndex: 2 } ] },
      ],
    },
  },
  {
    id: "kamran-aliyev",
    name: "Kamran Əliyev",
    avatarUrl: "/vercel.svg",
    specialty: "Digital SAT Math",
    bio: "Focus on geometry and data analysis.",
    age: 28,
    education: "Istanbul Technical University, Applied Mathematics",
    yearsTeaching: 5,
    traits: ["tələbkar", "praktik"],
    course: {
      id: "kamran-sat-math",
      title: "Digital SAT Math - Kamran's plan",
      description: "Geometry, chart interpretation, tables and graphs.",
      schedule: [
        { id: "kamran-m1", title: "Day 1: Geometry essentials", dayIndex: 0, script: "Perimeter, area, angles.", preQuiz: [] },
        { id: "kamran-m2", title: "Day 2: Charts & tables", dayIndex: 1, script: "Data interpretation and ratios.", preQuiz: [ { id: "kq1", question: "What is percent increase?", answers: ["decrease", "ratio", "% change", "amount"], correctIndex: 2 } ] },
      ],
    },
  },
  {
    id: "nigar-huseynova",
    name: "Nigar Hüseynova",
    avatarUrl: "/next.svg",
    specialty: "Digital SAT Reading & Writing",
    bio: "Strong experience in vocabulary and grammar.",
    age: 24,
    education: "Baku State University, Linguistics",
    yearsTeaching: 3,
    traits: ["şəfqətli", "dəqiq"],
    course: {
      id: "nigar-sat-rw",
      title: "Digital SAT R&W - Nigar's plan",
      description: "Grammar rules and word choice.",
      schedule: [
        { id: "nigar-r1", title: "Day 1: Grammar – commas & clauses", dayIndex: 0, script: "Comma rules and sentence structure.", preQuiz: [] },
        { id: "nigar-r2", title: "Day 2: Word choice", dayIndex: 1, script: "Choosing the right word in context.", preQuiz: [ { id: "nq1", question: "What is a comma splice?", answers: ["correct sentence", "faulty join", "vocabulary", "article"], correctIndex: 1 } ] },
      ],
    },
  },
  {
    id: "elvin-safarov",
    name: "Elvin Səfarov",
    avatarUrl: "/vercel.svg",
    specialty: "Digital SAT Math & Strategy",
    bio: "Expert in test strategies and time management.",
    age: 29,
    education: "University of Warsaw, Economics",
    yearsTeaching: 6,
    traits: ["strateji", "sakit"],
    course: {
      id: "elvin-sat-mix",
      title: "Digital SAT – Strategy & mixed topics",
      description: "Time allocation, test strategy, mixed questions.",
      schedule: [
        { id: "elvin-s1", title: "Day 1: Time strategy", dayIndex: 0, script: "Skimming and question selection.", preQuiz: [] },
        { id: "elvin-s2", title: "Day 2: Mixed practice", dayIndex: 1, script: "Mini tests from Math and R&W.", preQuiz: [ { id: "eq1", question: "What is the best strategy?", answers: ["do all in order", "start with easy", "start with hardest", "random"], correctIndex: 1 } ] },
      ],
    },
  },
];


