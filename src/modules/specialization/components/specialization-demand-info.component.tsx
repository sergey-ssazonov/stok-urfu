"use client";

import { InfoCircleOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";
import React, { FC, ReactNode } from "react";

type SpecializationDemandInfoProps = {
  coefficient: number;
  className?: string;
};

const SpecializationDemandInfo: FC<SpecializationDemandInfoProps> = ({
  coefficient,
  className,
}) => {
  const getDemandLabel = (): ReactNode => {
    if (coefficient > 1) {
      return <span className="text-emerald-600">Высокая востребованность</span>;
    }

    if (coefficient < 1) {
      return <span className="text-amber-600">Низкая востребованность</span>;
    }

    return <span className="text-slate-700">Сбалансированный спрос</span>;
  };

  const tooltipText =
    "Коэффициент показывает баланс между количеством вакансий и кандидатов. Если он больше 1 — вакансий больше, чем специалистов, профессия дефицитна. Если меньше 1 — специалистов больше, чем вакансий, конкуренция выше.";
  return (
    <div
      className={
        "mt-2 flex items-center justify-between text-xs text-slate-600 " + (className ?? "")
      }
    >
      <div className="flex flex-col">
        <span className="font-medium">Коэффициент: {coefficient.toFixed(2)}</span>
        {getDemandLabel()}
      </div>
      <Tooltip title={tooltipText} placement="topRight">
        <button
          type="button"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100"
        >
          <InfoCircleOutlined />
        </button>
      </Tooltip>
    </div>
  );
};

export default SpecializationDemandInfo;

