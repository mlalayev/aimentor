export type QuizQuestion = {
  id: string;
  question: string;
  answers: string[];
  correctIndex: number;
};

export type Lesson = {
  id: string;
  title: string;
  dayIndex: number; // 0-based day order
  script: string; // the lecture text to read via TTS
  preQuiz: QuizQuestion[]; // questions from previous lesson
};

export type Course = {
  id: string;
  title: string;
  description?: string;
  schedule: Lesson[]; // pre-scheduled lessons by day
};

export type Mentor = {
  id: string;
  name: string;
  avatarUrl?: string;
  specialty: string;
  bio?: string;
  age?: number;
  education?: string; // e.g., "Riga Technical University, Computer Science"
  yearsTeaching?: number;
  traits?: string[]; // e.g., ["şən", "zarafatcıl"]
  course: Course;
};

export type QuizResult = {
  total: number;
  correct: number;
};


