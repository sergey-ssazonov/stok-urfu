"use client";

import { Button } from "antd";
import React, { FC, useEffect } from "react";
import SpecializationDemandInfo from "./specialization-demand-info.component";
import { useRouter } from "next/navigation";

type SpecializationCardProps = {
  name: string;
  description: string;
  coefficient: number;
  isActive?: boolean;
  onClick?: () => void;
  recommendationPercent?: number;
};

const SpecializationCard: FC<SpecializationCardProps> = ({
  name,
  description,
  coefficient,
  isActive,
  onClick,
  recommendationPercent,
}) => {
  useEffect(() => {
    const studentSkills = [
      { name: "Алгоритмы и структуры данных", value: 40, currentValue: 40 },
      { name: "Программирование на Python", value: 55, currentValue: 55 },
      { name: "Базы данных и SQL", value: 45, currentValue: 45 },
      { name: "Математика и дискретный анализ", value: 50, currentValue: 50 },
      { name: "Командная работа", value: 60, currentValue: 60 },
    ];

    localStorage.setItem("studentSkills", JSON.stringify(studentSkills));
  }, []);
  const router = useRouter();
  const handleSelect = () => {
    const selectedSpecialization = {
      name,
      description,
      coefficient,
      recommendationPercent,
    };

    if (typeof window !== "undefined") {
      localStorage.setItem("selectedSpecialization", JSON.stringify(selectedSpecialization));
    }

    router.push("/courses");
  };

  return (
    <div
      className={`group relative flex aspect-[4/3] h-56 cursor-pointer flex-col rounded-xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md ${
        isActive ? "border-primary-green shadow-md" : "border-slate-200"
      }`}
      onClick={onClick}
    >
      {typeof recommendationPercent === "number" && (
        <div className="bg-primary-green/10 text-primary-green absolute top-3 right-3 rounded-full px-2 py-1 text-xs font-semibold">
          {recommendationPercent}%
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2">
        <h2 className="text-base font-semibold">{name}</h2>
        <p className="text-sm text-slate-700">{description}</p>
      </div>

      <div className="mt-2 flex flex-col justify-end">
        <SpecializationDemandInfo
          coefficient={coefficient}
          className="translate-y-13 transition-all delay-150 duration-200 group-hover:translate-y-0 group-hover:delay-0"
        />
        <div className="mt-2 h-12 overflow-hidden">
          <Button
            onClick={handleSelect}
            type="primary"
            size="middle"
            className="w-full translate-y-3 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-150"
          >
            Выбрать
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SpecializationCard;

