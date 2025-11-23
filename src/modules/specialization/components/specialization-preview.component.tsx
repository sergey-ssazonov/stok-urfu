"use client";

import React, { FC, useMemo, useState } from "react";
import SpecializationDemandInfo from "./specialization-demand-info.component";
import { TSkill } from "@/src/shared/types/skills";
import SkillsList from "@/src/shared/components/skill-progress/skills-list.component";
import { mergeSkillsByName } from "@/src/shared/lib/merge-skills";

type SpecializationPreviewProps = {
  name: string;
  description: string;
  coefficient: number;
  skills: TSkill[];
  recommendationPercent?: number;
  onClose?: () => void;
};

const SpecializationPreview: FC<SpecializationPreviewProps> = ({
  name,
  description,
  coefficient,
  skills,
  recommendationPercent,
  onClose,
}) => {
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
      // игнорируем ошибки localStorage / JSON
      return [];
    }
  });

  const mergedSkills = useMemo(
    () => mergeSkillsByName(studentSkills, [skills]),
    [studentSkills, skills]
  );

  return (
    <div
      className="border-left flex h-full flex-col gap-4 border-slate-200 bg-white p-4 px-6 py-8 opacity-0 shadow-sm transition-all duration-300 ease-out data-[visible=true]:translate-x-0 data-[visible=true]:opacity-100"
      data-visible
    >
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-lg font-semibold">{name}</h2>
          <p className="mt-1 text-sm text-slate-700">{description}</p>
        </div>

        <div className="flex items-start gap-2">
          {typeof recommendationPercent === "number" && (
            <div className="bg-primary-green/10 text-primary-green rounded-full px-2 py-1 text-xs font-semibold">
              {recommendationPercent}%
            </div>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 transition-colors hover:text-slate-600 focus-visible:outline-none"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-lg bg-slate-50 p-3">
        <div className="text-xs text-slate-700">
          <span className="font-medium">Востребованность</span>
        </div>
        <SpecializationDemandInfo coefficient={coefficient} className="mt-1" />
      </div>
      <SkillsList skills={mergedSkills} title="Ключевые навыки" />
    </div>
  );
};

export default SpecializationPreview;

