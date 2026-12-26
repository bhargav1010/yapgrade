export const LEVELS = [
  { id: "beginner", label: "Beginner", seconds: 30 },
  { id: "intermediate", label: "Intermediate", seconds: 60 },
  { id: "advanced", label: "Advanced", seconds: 90 },
] as const;

export type Level = (typeof LEVELS)[number]["id"];
