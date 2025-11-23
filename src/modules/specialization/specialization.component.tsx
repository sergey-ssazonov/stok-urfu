"use client";

import { Button } from "antd";
import React, { FC, useMemo, useState } from "react";
import SpecializationCard from "./components/specialization-card.component";
import SpecializationPreview from "./components/specialization-preview.component";
import { TSkill } from "@/src/shared/types/skills";
import SpecializationTest from "./components/test/test.component";
import type { SpecializationTestResult, TestQuestion } from "./components/test/test";

type Specialization = {
  id: string;
  name: string;
  description: string;
  coefficient: number;
  skills: TSkill[];
};

const SPECIALIZATIONS: Specialization[] = [
  {
    id: "frontend",
    name: "Фронтенд‑разработчик",
    description: "Разработка интерфейсов веб‑приложений и сайтов.",
    coefficient: 1.3,
    skills: [
      { name: "JavaScript / TypeScript", value: 85 },
      { name: "React", value: 80 },
      { name: "HTML & CSS", value: 90 },
      { name: "UI/UX", value: 70 },
      { name: "Работа с API", value: 75 },
    ],
  },
  {
    id: "backend",
    name: "Бэкенд‑разработчик",
    description: "Создание серверной логики и API для приложений.",
    coefficient: 1.1,
    skills: [
      { name: "Node.js / Java / Python", value: 80, currentValue: 0 },
      { name: "Работа с БД", value: 85, currentValue: 40 },
      { name: "Проектирование API", value: 80, currentValue: 40 },
      { name: "Архитектура приложений", value: 75, currentValue: 50 },
      { name: "Тестирование", value: 65, currentValue: 30 },
    ],
  },

  {
    id: "datasci",
    name: "Специалист по данным",
    description: "Аналитика данных, построение моделей и отчётов.",
    coefficient: 0.9,
    skills: [
      { name: "Python / R", value: 80 },
      { name: "SQL", value: 85 },
      { name: "Статистика", value: 75 },
      { name: "ML-библиотеки", value: 70 },
      { name: "Визуализация данных", value: 80 },
    ],
  },
  {
    id: "mobile",
    name: "Мобильный разработчик",
    description: "Создание приложений для iOS и Android.",
    coefficient: 1.0,
    skills: [
      { name: "Kotlin / Swift / Flutter", value: 80 },
      { name: "UI мобильных приложений", value: 85 },
      { name: "Работа с API", value: 75 },
      { name: "Публикация в сторах", value: 70 },
    ],
  },
  {
    id: "devops",
    name: "DevOps / SRE инженер",
    description: "Настройка инфраструктуры, CI/CD и наблюдаемости.",
    coefficient: 1.2,
    skills: [
      { name: "Docker / Kubernetes", value: 85 },
      { name: "CI/CD", value: 80 },
      { name: "Облачные провайдеры", value: 75 },
      { name: "Мониторинг и логирование", value: 80 },
    ],
  },
  {
    id: "pm",
    name: "Продакт‑менеджер IT‑продукта",
    description: "Формирование видения продукта и работа с командами разработки.",
    coefficient: 0.8,
    skills: [
      { name: "Аналитика требований", value: 80 },
      { name: "Коммуникация с командой", value: 85 },
      { name: "Работа с метриками", value: 75 },
      { name: "Планирование релизов", value: 70 },
    ],
  },
];

const TEST_QUESTIONS: TestQuestion[] = [
  {
    id: "experience",
    text: "Какой у вас уровень опыта в программировании?",
    multiple: false,
    options: [
      { id: "beginner", text: "Новичок" },
      { id: "intermediate", text: "Уверенный пользователь" },
      { id: "advanced", text: "Опытный разработчик" },
    ],
  },
  {
    id: "preferences",
    text: "Что вам больше всего нравится в работе с технологиями?",
    multiple: true,
    options: [
      { id: "ui", text: "Создавать интерфейсы и работать с дизайном" },
      { id: "logic", text: "Продумывать бизнес‑логику и архитектуру" },
      { id: "data", text: "Анализировать данные и строить отчёты" },
      { id: "performance", text: "Оптимизировать производительность" },
    ],
  },
  {
    id: "stack",
    text: "С какими технологиями вы уже пробовали работать?",
    multiple: true,
    options: [
      { id: "js", text: "JavaScript / TypeScript" },
      { id: "backend", text: "Node.js / Java / Python" },
      { id: "sql", text: "SQL и базы данных" },
      { id: "ml", text: "Библиотеки машинного обучения" },
    ],
  },
];

const SpecializationPage: FC = () => {
  const directionTitle = "Направление подготовки: Информатика и вычислительная техника";
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isTestOpen, setIsTestOpen] = useState(false);
  const [recommendations, setRecommendations] = useState<SpecializationTestResult>({});

  const selectedSpec = useMemo(
    () => SPECIALIZATIONS.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  return (
    <section className="flex h-dvh w-full">
      <div className="flex h-full w-full">
        <div className="flex h-full flex-1 flex-col gap-6 px-6 py-8">
          <header className="flex flex-col gap-4">
            <h1 className="text-2xl font-semibold">{directionTitle}</h1>
            <p className="text-sm text-slate-700">
              Вы можете пройти небольшой тест, который поможет понять, какая профессия внутри
              направления подойдёт вам больше всего.
            </p>
            <Button
              type="primary"
              size="large"
              className="w-fit"
              onClick={() => setIsTestOpen(true)}
            >
              Узнать свою будущую специальность
            </Button>
            <p className="text-sm text-slate-700">
              Или вы можете выбрать специальность самостоятельно из списка ниже.
            </p>
          </header>

          <section className="flex flex-wrap gap-6">
            {SPECIALIZATIONS.map((spec) => (
              <SpecializationCard
                key={spec.id}
                name={spec.name}
                description={spec.description}
                coefficient={spec.coefficient}
                recommendationPercent={recommendations[spec.id]}
                isActive={spec.id === selectedId}
                onClick={() => setSelectedId(spec.id)}
              />
            ))}
          </section>
        </div>

        <div
          className={`h-full overflow-hidden border-l border-slate-200 bg-slate-50 transition-all duration-300 ${
            selectedSpec ? "w-1/3 opacity-100" : "w-0 opacity-0"
          }`}
        >
          {selectedSpec && (
            <SpecializationPreview
              name={selectedSpec.name}
              description={selectedSpec.description}
              coefficient={selectedSpec.coefficient}
              recommendationPercent={recommendations[selectedSpec.id]}
              skills={selectedSpec.skills}
              onClose={() => setSelectedId(null)}
            />
          )}
        </div>
      </div>

      <SpecializationTest
        open={isTestOpen}
        onClose={() => setIsTestOpen(false)}
        questions={TEST_QUESTIONS}
        onFinish={(result) => {
          setRecommendations(result);
        }}
      />
    </section>
  );
};

export default SpecializationPage;

