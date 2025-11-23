"use client";

import { FC, useMemo, useState } from "react";
import { Button, Select, Radio } from "antd";
import { DownOutlined } from "@ant-design/icons";
import CourseCard from "./components/course-card/course-card.component";
import HeaderSubject from "./components/header-subject.component";
import { TSkill } from "@/src/shared/types/skills";
import { mergeSkillsByName } from "@/src/shared/lib/merge-skills";
import PreviewSkillsCourses from "./components/preview-student-skills.component";
import { useGetCourse } from "./api/useGetCourse";
import AiDescription from "./components/ai-description/ai-description.component";
import { Course, Subject, SubjectType, CourseLevel } from "./types/course";
import type { ApiSubcourse } from "./api/useGetCourse";

const studentProfile = {
  direction: "Аналитика данных",
  specialization: "Продуктовый аналитик",
  baseSkills: [
    { name: "Коммуникация", value: 50 },
    { name: "Работа с данными", value: 40 },
    { name: "SQL", value: 35 },
  ] as TSkill[],
};

const Recomendation: FC = () => {
  const { data, loading, error } = useGetCourse();

  const [selectedBySubject, setSelectedBySubject] = useState<Record<string, string | null>>({});
  const [subjectViewMode, setSubjectViewMode] = useState<Record<string, "all" | "recommended">>({});
  const [collapsedSubjects, setCollapsedSubjects] = useState<Record<string, boolean>>({});
  const [subjectSort, setSubjectSort] = useState<"required-first" | "elective-first">(
    "required-first"
  );
  const [semester, setSemester] = useState<"1" | "2" | "3" | "4">("1");

  const [baseSkills] = useState<TSkill[]>(() => {
    if (typeof window === "undefined") {
      return studentProfile.baseSkills;
    }

    try {
      const raw = localStorage.getItem("selectedSpecialization");
      if (!raw) return studentProfile.baseSkills;

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed?.studentSkills)) {
        return studentProfile.baseSkills;
      }

      const skills: TSkill[] = parsed.studentSkills
        .filter((s: any) => typeof s?.name === "string" && typeof s?.value === "number")
        .map((s: any) => ({
          name: s.name,
          value: s.value,
          currentValue: typeof s.currentValue === "number" ? s.currentValue : s.value,
        }));

      return skills.length > 0 ? skills : studentProfile.baseSkills;
    } catch {
      return studentProfile.baseSkills;
    }
  });

  const {
    subjects,
    recommendationMap,
  }: {
    subjects: Subject[];
    recommendationMap: Record<string, boolean>;
  } = useMemo(() => {
    if (!data)
      return {
        subjects: [],
        recommendationMap: {},
      };

    const recommendationMap: Record<string, boolean> = {};

    const mapApiToCourse = (
      src: {
        id: number;
        title: string;
        description: string | null;
        difficultyLevels: string[] | null;
        hoursPerWeek: number;
        infoUrl: string | null;
        skills: { skill: { name: string }; level: number }[];
      },
      isRecommended?: boolean
    ): Course => {
      const level: CourseLevel =
        src.hoursPerWeek <= 4 ? "easy" : src.hoursPerWeek <= 7 ? "medium" : "hard";

      const skills: TSkill[] = (src.skills ?? []).map((s) => ({
        name: s.skill.name,
        // level уже приходит в диапазоне 0-100, используем его напрямую
        value: s.level,
      }));

      const course: Course = {
        id: String(src.id),
        title: src.title,
        level,
        skills,
        timePerWeekHours: src.hoursPerWeek,
        description: src.description ?? "",
        url: src.infoUrl ?? "#",
      };

      if (typeof isRecommended === "boolean") {
        recommendationMap[course.id] = isRecommended;
      }

      return course;
    };

    const subjects: Subject[] = data.map((course) => {
      const type: SubjectType = course.type === "Обязательный" ? "required" : "elective";

      const courses: Course[] =
        type === "required"
          ? [
              mapApiToCourse(
                {
                  id: course.id,
                  title: course.title,
                  description: course.description,
                  difficultyLevels: course.difficultyLevels,
                  hoursPerWeek: course.hoursPerWeek,
                  infoUrl: course.infoUrl,
                  skills: course.skills,
                },
                true
              ),
            ]
          : (course.subcourses ?? []).map((sub: ApiSubcourse) =>
              mapApiToCourse(
                {
                  id: sub.course.id,
                  title: sub.course.title,
                  description: sub.course.description,
                  difficultyLevels: sub.course.difficultyLevels,
                  hoursPerWeek: sub.course.hoursPerWeek,
                  infoUrl: sub.course.infoUrl,
                  skills: sub.course.skills,
                },
                sub.isRecommended
              )
            );

      return {
        id: String(course.id),
        name: course.title,
        type,
        courses,
      };
    });

    return {
      subjects,
      recommendationMap,
    };
  }, [data]);

  const sortedSubjects = useMemo(() => {
    const base = [...subjects];

    if (subjectSort === "required-first") {
      return base.sort((a, b) => {
        if (a.type === b.type) return 0;
        return a.type === "required" ? -1 : 1;
      });
    }

    if (subjectSort === "elective-first") {
      return base.sort((a, b) => {
        if (a.type === b.type) return 0;
        return a.type === "elective" ? -1 : 1;
      });
    }

    return base;
  }, [subjectSort, subjects]);

  const selectedCourses = useMemo(() => {
    return sortedSubjects.flatMap((subject) => {
      const selectedCourseId = selectedBySubject[subject.id];
      if (!selectedCourseId) return [] as Course[];

      const course = subject.courses.find((c) => c.id === selectedCourseId);
      return course ? [course] : [];
    });
  }, [selectedBySubject, sortedSubjects]);

  const mergedSkills = useMemo(
    () =>
      mergeSkillsByName(
        baseSkills,
        selectedCourses.map((c) => c.skills)
      ),
    [baseSkills, selectedCourses]
  );

  const isCourseRecommended = (course: Course): boolean => {
    return !!recommendationMap[course.id];
  };

  const handleSubjectViewChange = (subjectId: string, mode: "all" | "recommended") => {
    setSubjectViewMode((prev) => ({
      ...prev,
      [subjectId]: mode,
    }));
  };

  const toggleSubjectCollapse = (subjectId: string) => {
    setCollapsedSubjects((prev) => ({
      ...prev,
      [subjectId]: !prev[subjectId],
    }));
  };

  const allCollapsed = useMemo(
    () => sortedSubjects.every((subject) => collapsedSubjects[subject.id]),
    [sortedSubjects, collapsedSubjects]
  );

  const isSemesterLocked = semester === "3" || semester === "4";

  const handleToggleAllSubjects = () => {
    const nextCollapsed = !allCollapsed;

    setCollapsedSubjects((prev) => {
      const updated: Record<string, boolean> = { ...prev };
      sortedSubjects.forEach((subject) => {
        updated[subject.id] = nextCollapsed;
      });
      return updated;
    });
  };

  return (
    <section className="px-6 py-8">
      {loading && (
        <div className="mb-4 text-sm text-slate-500">Загружаем рекомендации по курсам…</div>
      )}
      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          Не удалось загрузить курсы. Попробуйте обновить страницу.
        </div>
      )}
      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-4 space-y-6 lg:col-span-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Select
                size="small"
                value={semester}
                style={{ minWidth: 180 }}
                onChange={(value) => setSemester(value)}
                options={[
                  { value: "1", label: "1 семестр" },
                  { value: "2", label: "2 семестр" },
                  { value: "3", label: "3 семестр" },
                  { value: "4", label: "4 семестр" },
                ]}
              />

              <Select
                size="small"
                value={subjectSort}
                style={{ minWidth: 220 }}
                onChange={(value) => setSubjectSort(value)}
                options={[
                  { value: "required-first", label: "Сначала обязательные" },
                  { value: "elective-first", label: "Сначала элективные" },
                ]}
              />
            </div>

            <Button size="small" onClick={handleToggleAllSubjects}>
              {allCollapsed ? "Развернуть все" : "Свернуть все"}
            </Button>
          </div>

          {isSemesterLocked && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Выбор курсов пока не доступен для этого семестра.
            </div>
          )}

          {!isSemesterLocked &&
            sortedSubjects.map((subject) => {
              const rawMode =
                subjectViewMode[subject.id] ??
                (subject.type === "elective" ? "recommended" : "all");
              const mode = subject.type === "elective" ? rawMode : "all";
              const isCollapsed = collapsedSubjects[subject.id] ?? false;

              const sortedCourses = [...subject.courses].sort((a, b) => {
                const aRec = isCourseRecommended(a) ? 1 : 0;
                const bRec = isCourseRecommended(b) ? 1 : 0;
                return bRec - aRec;
              });

              const visibleCourses =
                mode === "all"
                  ? sortedCourses
                  : sortedCourses.filter((course) => isCourseRecommended(course));

              return (
                <div
                  key={subject.id}
                  className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <HeaderSubject title={subject.name} variant={subject.type} />
                    <button
                      type="button"
                      onClick={() => toggleSubjectCollapse(subject.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    >
                      <DownOutlined
                        className={`text-xs transition-transform duration-200 ${
                          isCollapsed ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isCollapsed ? "max-h-0 opacity-0" : "mt-2 max-h-[1000px] opacity-100"
                    }`}
                  >
                    {subject.type === "elective" && (
                      <div className="mb-2 flex items-center gap-3">
                        <Radio.Group
                          size="small"
                          value={mode}
                          onChange={(e) =>
                            handleSubjectViewChange(
                              subject.id,
                              e.target.value as "all" | "recommended"
                            )
                          }
                        >
                          <Radio.Button value="all">Все</Radio.Button>
                          <Radio.Button value="recommended">Рекомендованные</Radio.Button>
                        </Radio.Group>

                        <AiDescription
                          sortedSubjects={
                            subject.type === "elective"
                              ? subject.courses.filter((course) => isCourseRecommended(course))
                              : []
                          }
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 md:grid-cols-3">
                      {visibleCourses.map((course) => (
                        <CourseCard
                          key={course.id}
                          title={course.title}
                          level={course.level}
                          skills={course.skills}
                          timePerWeekHours={course.timePerWeekHours}
                          description={course.description}
                          url={course.url}
                          selected={selectedBySubject[subject.id] === course.id}
                          selectable={subject.type === "elective"}
                          onSelect={() => {
                            if (subject.type !== "elective") return;

                            setSelectedBySubject((prev) => {
                              const current = prev[subject.id] ?? null;

                              return {
                                ...prev,
                                [subject.id]: current === course.id ? null : course.id,
                              };
                            });
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        <div className="col-span-4 h-full self-start lg:col-span-1">
          <PreviewSkillsCourses
            direction={studentProfile.direction}
            specialization={studentProfile.specialization}
            baseSkills={mergedSkills}
          />
        </div>
      </div>
    </section>
  );
};

export default Recomendation;

