export type Course = {
  id: string;
  title: string;
  level: CourseLevel;
  skills: TSkill[];
  timePerWeekHours: number;
  description: string;
  url: string;
};

export type SubjectType = "required" | "elective";

export type CourseLevel = "easy" | "medium" | "hard";

export type Subject = {
  id: string;
  name: string;
  type: SubjectType;
  courses: Course[];
};

