"use client"

import SkillProgress from "@/src/shared/components/skill-progress/skill-progress.component";
import { TSkill } from "@/src/shared/types/skills";
import React, { FC, useMemo, useState } from "react";
import { mergeSkillsByName } from "@/src/shared/lib/merge-skills";

type TPreviewSkillsCoursesProps = {
  direction: string;
  specialization: string;
  baseSkills: TSkill[];
};

const PreviewSkillsCourses: FC<TPreviewSkillsCoursesProps> = ({
  specialization,
  baseSkills,
}) => {
  const [storedSpecialization] = useState<string>(() => {
    if (typeof window === "undefined") return "";

    try {
      const data = localStorage.getItem("selectedSpecialization");
      if (!data) return "";

      const parsed = JSON.parse(data);
      if (parsed && typeof parsed.name === "string") {
        return parsed.name;
      }
    } catch {
      // ignore JSON/localStorage errors
    }

    return "";
  });

  const [studentSkills] = useState<TSkill[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const raw = localStorage.getItem("studentSkills");
      if (!raw) return [];

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];

      const normalized: TSkill[] = parsed
        .filter((s: any) => typeof s?.name === "string" && typeof s?.value === "number")
        .map((s: any) => ({
          name: s.name,
          value: s.value,
          currentValue: typeof s.currentValue === "number" ? s.currentValue : s.value,
        }));

      return normalized;
    } catch {
      // ignore
    }

    return [];
  });

  const mergedSkills = useMemo(() => {
    if (!studentSkills.length) {
      return baseSkills;
    }

    // studentSkills — базовый профиль студента,
    // baseSkills (из Recomendation) — эффекты выбранных курсов.
    return mergeSkillsByName(studentSkills, [baseSkills]);
  }, [studentSkills, baseSkills]);

  return (
    <section className="h-full">
      <div className="sticky top-8 mt-9 lg:flex lg:flex-col lg:gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Профиль студента
          </div>
          <div className="space-y-1 text-sm">
            <div className="text-slate-500">Направление</div>
            <div className="font-medium text-slate-900">Информатика и вычислительная техника</div>
          </div>
          <div className="mt-3 space-y-1 text-sm">
            <div className="text-slate-500">Специальность</div>
            <div className="font-medium text-slate-900">
              {storedSpecialization || specialization}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Навыки
          </div>
          <div className="mb-4 space-y-2">
            {mergedSkills.map((skill) => (
              <SkillProgress
                key={skill.name}
                name={skill.name}
                value={skill.value}
                currentValue={skill.currentValue}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreviewSkillsCourses;

