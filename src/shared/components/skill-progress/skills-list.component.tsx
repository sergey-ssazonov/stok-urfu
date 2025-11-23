import React, { FC } from "react";
import { TSkill } from "../../types/skills";
import LegendaSkills from "./legenda-skills.component";
import SkillProgress from "./skill-progress.component";

type TSkillsListProps = {
  skills: TSkill[];
  title: string;
};

const SkillsList: FC<TSkillsListProps> = ({ skills, title }) => {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <LegendaSkills />

      <div className="flex  flex-col gap-2 overflow-auto pr-1">
        {skills.map((skill) => (
          <SkillProgress
            key={skill.name}
            name={skill.name}
            value={skill.value}
            currentValue={skill.currentValue}
          />
        ))}
      </div>
    </div>
  );
};

export default SkillsList;

