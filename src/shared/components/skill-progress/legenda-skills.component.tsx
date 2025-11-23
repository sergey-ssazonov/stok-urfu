import { FC } from "react";

const LegendaSkills: FC = () => {
  return (
    <div className="justify- flex items-center gap-4 text-[11px] text-neutral-500">
      <span className="inline-flex items-center gap-1">
        <span className="bg-primary-green h-2 w-2 rounded-full" />
        <span>Ваш уровень</span>
      </span>
      <span className="inline-flex items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-[#5acc71]/40" />
        <span>После курса</span>
      </span>
    </div>
  );
};
export default LegendaSkills;

