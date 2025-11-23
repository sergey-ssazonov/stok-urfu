"use client";

import React, { FC, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Tabs, Card } from "antd";
import { TSkill } from "@/src/shared/types/skills";
import Tree from "./tree.component";

const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

type ChartSkillSeries = {
  labels: string[];
  studentValues: number[];
  specializationValues: number[];
};

const HomePage: FC = () => {
  const [studentSkills] = useState<TSkill[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const rawStudent = localStorage.getItem("studentSkills");
      if (!rawStudent) return [];

      const parsed = JSON.parse(rawStudent);
      if (!Array.isArray(parsed)) return [];

      const normalized: TSkill[] = parsed
        .filter((s: unknown): s is TSkill => {
          const v = s as Partial<TSkill>;
          return typeof v?.name === "string" && typeof v?.value === "number";
        })
        .map((s) => ({
          name: s.name,
          value: s.value,
          currentValue: typeof s.currentValue === "number" ? s.currentValue : s.value,
        }));

      return normalized;
    } catch {
      // ignore
      return [];
    }
  });

  const [specializationSkills] = useState<TSkill[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const rawSpec = localStorage.getItem("specializationSkills");
      const rawSelected = localStorage.getItem("selectedSpecialization");

      let source: unknown = null;
      if (rawSpec) {
        source = JSON.parse(rawSpec);
      } else if (rawSelected) {
        const parsedSel = JSON.parse(rawSelected);
        source = parsedSel?.skills ?? parsedSel?.specializationSkills;
      }

      if (!Array.isArray(source)) return [];

      const normalizedSpec: TSkill[] = source
        .filter((s: unknown): s is TSkill => {
          const v = s as Partial<TSkill>;
          return typeof v?.name === "string" && typeof v?.value === "number";
        })
        .map((s) => ({
          name: s.name,
          value: s.value,
          currentValue: typeof s.currentValue === "number" ? s.currentValue : s.value,
        }));

      return normalizedSpec;
    } catch {
      // ignore
      return [];
    }
  });

  const skillSeries: ChartSkillSeries = useMemo(() => {
    const mapStudent = new Map<string, number>();
    const mapSpec = new Map<string, number>();

    studentSkills.forEach((s) => {
      mapStudent.set(s.name, s.value);
    });
    specializationSkills.forEach((s) => {
      mapSpec.set(s.name, s.value);
    });

    const labelSet = new Set<string>([...mapStudent.keys(), ...mapSpec.keys()]);
    const labels = Array.from(labelSet);

    const studentValues = labels.map((name) => mapStudent.get(name) ?? 0);
    const specializationValues = labels.map((name) => mapSpec.get(name) ?? 0);

    return {
      labels,
      studentValues,
      specializationValues,
    };
  }, [studentSkills, specializationSkills]);

  const pieData = useMemo(() => {
    // Приблизительно считаем "пройденные курсы" через покрытие навыков:
    // суммируем прогресс студента по навыкам относительно требований специальности.
    if (!specializationSkills.length || !studentSkills.length) {
      return {
        completed: 0,
        remaining: 100,
      };
    }

    const specMap = new Map<string, number>();
    specializationSkills.forEach((s) => specMap.set(s.name, s.value));

    let achieved = 0;
    let required = 0;

    specMap.forEach((reqValue, name) => {
      const stud = studentSkills.find((s) => s.name === name);
      const studValue = stud?.value ?? 0;
      required += reqValue;
      achieved += Math.min(studValue, reqValue);
    });

    if (required <= 0) {
      return {
        completed: 0,
        remaining: 100,
      };
    }

    const ratio = Math.max(0, Math.min(1, achieved / required));
    const completed = Math.round(ratio * 100);

    return {
      completed,
      remaining: 100 - completed,
    };
  }, [studentSkills, specializationSkills]);

  return (
    <main className="px-6 py-8">
      <section className="w-full space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Добро пожаловать в STOK</h1>
          <p className="max-w-xl text-sm text-slate-600">
            Здесь вы можете увидеть свой текущий профиль навыков, сравнение с выбранной
            специальностью и общий прогресс по образовательной траектории.
          </p>
        </div>
      </section>

      <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <section className="space-y-4">
          <Card
            title="Прогресс по курсам"
            size="small"
            className="w-full border border-slate-200 bg-transparent shadow-sm"
          >
            <div className="mt-2 flex justify-center">
              <ApexChart
                type="donut"
                height={196}
                options={{
                  labels: ["Пройдено", "Осталось"],
                  legend: {
                    position: "bottom",
                  },
                  plotOptions: {
                    pie: {
                      donut: {
                        size: "70%",
                      },
                    },
                  },
                  dataLabels: {
                    enabled: true,
                    formatter: (val: number) => `${Math.round(val)}%`,
                  },
                }}
                series={[pieData.completed, pieData.remaining]}
              />
            </div>
          </Card>

          <Tree />
        </section>

        <section>
          <Card
            title="Дашборд навыков"
            size="small"
            className="h-full min-h-[500px] border border-slate-200 bg-transparent shadow-sm"
          >
            <Tabs
              defaultActiveKey="radar"
              items={[
                {
                  key: "radar",
                  label: "Radar chart",
                  children: (
                    <div className="mt-3">
                      <ApexChart
                        type="radar"
                        height={500}
                        options={{
                          chart: {
                            toolbar: { show: false },
                          },
                          xaxis: {
                            categories: skillSeries.labels,
                          },
                          yaxis: {
                            max: 100,
                          },
                          stroke: {
                            width: 2,
                          },
                          legend: {
                            position: "bottom",
                          },
                        }}
                        series={[
                          {
                            name: "Студент",
                            data: skillSeries.studentValues,
                          },
                          {
                            name: "Специальность",
                            data: skillSeries.specializationValues,
                          },
                        ]}
                      />
                    </div>
                  ),
                },
                {
                  key: "bar",
                  label: "Bar chart",
                  children: (
                    <div className="mt-3">
                      <ApexChart
                        type="bar"
                        height={320}
                        options={{
                          chart: {
                            stacked: false,
                            toolbar: { show: false },
                          },
                          xaxis: {
                            categories: skillSeries.labels,
                          },
                          yaxis: {
                            max: 100,
                          },
                          plotOptions: {
                            bar: {
                              columnWidth: "40%",
                            },
                          },
                          legend: {
                            position: "bottom",
                          },
                        }}
                        series={[
                          {
                            name: "Студент",
                            data: skillSeries.studentValues,
                          },
                          {
                            name: "Специальность",
                            data: skillSeries.specializationValues,
                          },
                        ]}
                      />
                    </div>
                  ),
                },
              ]}
            />
          </Card>
        </section>
      </div>
    </main>
  );
};

export default HomePage;

