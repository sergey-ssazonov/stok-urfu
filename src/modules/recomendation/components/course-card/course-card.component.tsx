import React, { FC } from "react";
import { Button } from "antd";
import SkillProgress from "@/src/shared/components/skill-progress/skill-progress.component";
import { TSkill } from "@/src/shared/types/skills";

type TCourseLevel = "easy" | "medium" | "hard";


type TCourseCardProps = {
  title: string;
  level: TCourseLevel;
  skills: TSkill[];
  timePerWeekHours: number;
  description: string;
  url: string;
  selected?: boolean;
  onSelect?: () => void;
  selectable?: boolean;
};

const levelLabel: Record<TCourseLevel, string> = {
  easy: "лёгкий",
  medium: "средний",
  hard: "сложный",
};

const levelColor: Record<TCourseLevel, string> = {
  easy: "bg-emerald-100 text-emerald-800",
  medium: "bg-amber-100 text-amber-800",
  hard: "bg-rose-100 text-rose-800",
};

const CourseCard: FC<TCourseCardProps> = ({
  title,
  level,
  skills,
  timePerWeekHours,
  description,
  url,
  selected,
  onSelect,
  selectable = true,
}) => {
  const visibleSkills = skills.slice(0, 3);
  // const hasMoreSkills = skills.length > 3;

  return (
    <div
      className={`group relative flex h-full cursor-pointer flex-col rounded-xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md ${
        selected ? "border-primary-green shadow-md" : "border-slate-200"
      }`}
    >
      <div className="flex-1 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-3 text-sm leading-snug font-semibold text-neutral-900">
            {title}
          </h3>
          <span
            className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${levelColor[level]}`}
          >
            {levelLabel[level]}
          </span>
        </div>

        {visibleSkills.length > 0 && (
          <div className="space-y-1">
            <div className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
              Навыки
            </div>
            <div className="flex flex-col gap-1.5">
              {visibleSkills.map((skill) => (
                <SkillProgress key={skill.name} name={skill.name} value={skill.value} />
              ))}
            </div>

            {/* {hasMoreSkills && (
              <Button type="text" size="small" className="px-0 text-[11px]">
                Посмотреть больше
              </Button>
            )} */}
          </div>
        )}

        <div className="mt-2 space-y-1 text-xs text-neutral-700">
          <p className="line-clamp-3 leading-snug">{description}</p>
          <a
            href={url}
            className="inline-flex text-[11px] font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Ссылка на курс
          </a>
        </div>
      </div>

      <div className="mt-3 flex flex-col justify-end">
        <div
          className={
            selected
              ? ""
              : `transition-all delay-150 duration-200 group-hover:delay-0 ${
                  selectable ? "translate-y-3 group-hover:translate-y-0" : ""
                }`
          }
        >
          <div className="flex items-baseline justify-between text-xs text-neutral-600">
            <span className="text-[11px] tracking-wide text-neutral-500 uppercase">
              Время в неделю
            </span>
            <span className="font-medium text-neutral-800">~{timePerWeekHours} ч/нед</span>
          </div>
        </div>

        {selectable && (
          <div className="mt-2 h-8 overflow-hidden">
            <Button
              type="primary"
              ghost={selected}
              size="small"
              block
              onClick={onSelect}
              className={
                selected
                  ? "text-xs"
                  : "translate-y-3 text-xs opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-150"
              }
            >
              {selected ? "Отменить" : "Выбрать"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;

