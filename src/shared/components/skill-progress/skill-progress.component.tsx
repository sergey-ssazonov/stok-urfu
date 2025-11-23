import React, { FC } from "react";
import { TSkill } from "../../types/skills";

const SkillProgress: FC<TSkill> = ({ name, value, currentValue }) => {
  const clamp = (v: number) => Math.min(100, Math.max(0, v));

  const safeTarget = clamp(value);
  const safeCurrent =
    currentValue === undefined ? undefined : clamp(Math.min(currentValue, safeTarget));

  return (
    <div className="w-full space-y-1.5">
      {/* Заголовок */}
      {safeCurrent === undefined || currentValue === value ? (
        // Старый вариант, если нет currentValue
        <div className="flex items-center justify-between text-xs font-medium text-neutral-900">
          <span>{name}</span>
          <span>{safeTarget}%</span>
        </div>
      ) : (
        // Расширенный вариант, если есть текущий уровень
        <div className="space-y-0.5">
          <div className="flex items-center justify-between text-xs font-medium text-neutral-900">
            <span>{name}</span>
            <span>
              {safeCurrent}% → {safeTarget}%
            </span>
          </div>
        </div>
      )}

      {/* Полоска прогресса */}
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-neutral-200">
        {/* Цель после курса (фон, более светлый) */}
        <div
          className="bg-[#5acc71]/40 absolute inset-y-0 left-0 rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${safeTarget}%` }}
        />

        {/* Текущий уровень (поверх, более яркий) */}
        {safeCurrent !== undefined && (
          <div
            className="bg-primary-green absolute inset-y-0 left-0 z-10 rounded-full transition-[width] duration-300 ease-out"
            style={{ width: `${safeCurrent}%` }}
          />
        )}

        {/* Если currentValue не передан — один зелёный бар как раньше */}
        {safeCurrent === undefined && (
          <div
            className="bg-primary-green h-full rounded-full transition-[width] duration-300 ease-out"
            style={{ width: `${safeTarget}%` }}
          />
        )}
      </div>
    </div>
  );
};

export default SkillProgress;

