import { TSkill } from "../types/skills";

/**
 * Объединяет навыки пользователя и навыки от курсов.
 * "ID" навыка — это его name.
 *
 * baseSkills  — текущие навыки человека (currentValue и value одинаковые либо value = текущий уровень).
 * courseSkillsGroups — массив массивов навыков от разных курсов.
 *
 * Результат:
 *  - value        — целевой уровень навыка с учётом всех курсов (ограничен 0..100)
 *  - currentValue — исходный уровень навыка у человека (если был в baseSkills)
 */
export function mergeSkillsByName(baseSkills: TSkill[], courseSkillsGroups: TSkill[][]): TSkill[] {
  const result = new Map<string, TSkill>();

  // Сначала кладём базовые навыки пользователя
  baseSkills.forEach((skill) => {
    result.set(skill.name, {
      name: skill.name,
      // считаем, что value = текущий уровень
      value: skill.value,
      currentValue: skill.value,
    });
  });

  // Затем добавляем навыки от всех курсов
  courseSkillsGroups.forEach((skills) => {
    skills.forEach((skill) => {
      const existing = result.get(skill.name);

      if (!existing) {
        // навык только из курсов, у пользователя его не было
        result.set(skill.name, {
          name: skill.name,
          value: clamp(skill.value, 0, 100),
          currentValue: 0,
        });
        return;
      }

      const current = existing.currentValue ?? existing.value ?? 0;
      const nextValue = clamp(existing.value + skill.value, 0, 100);

      result.set(skill.name, {
        ...existing,
        value: nextValue,
        currentValue: current,
      });
    });
  });

  return Array.from(result.values());
}

/**
 * Упрощённый вариант для одного курса:
 *  - baseSkills  — навыки человека
 *  - courseSkills — навыки выбранного курса
 */
export function mergeTwoSkillLists(baseSkills: TSkill[], courseSkills: TSkill[]): TSkill[] {
  return mergeSkillsByName(baseSkills, [courseSkills]);
}

function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

