"use client";

import React, { FC, useEffect, useMemo, useState } from "react";
import { Modal, Button } from "antd";
import type { SpecializationTestProps, SpecializationTestResult } from "./test";
import SuccessStep from "./success-step.component";
import FinalStep from "./final-step.component";
import QuestionStep from "./question-step.component";
import LoadingOverlay from "./loading-overlay.component";

const SpecializationTest: FC<SpecializationTestProps> = ({
  open,
  onClose,
  questions,
  onFinish,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [freeText, setFreeText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loadingPhraseIndex, setLoadingPhraseIndex] = useState(0);

  const totalSteps = useMemo(() => questions.length + 1, [questions.length]);
  const isLastStep = currentIndex === questions.length;

  const loadingPhrases = useMemo(
    () => [
      "Выбираем для вас лучшую профессию...",
      "Анализируем ваши ответы...",
      "Сопоставляем интересы и навыки...",
      "Формируем персональные рекомендации...",
    ],
    []
  );

  useEffect(() => {
    if (!isSubmitting) {
      return;
    }

    const interval = setInterval(() => {
      setLoadingPhraseIndex((prev) => (prev + 1) % loadingPhrases.length);
    }, 2500);

    return () => {
      clearInterval(interval);
    };
  }, [isSubmitting, loadingPhrases.length]);

  const handleSingleChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: [value] }));
  };

  const handleMultipleChange = (questionId: string, value: string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0 && !isSubmitting && !isSuccess) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);

      await new Promise((resolve) => setTimeout(resolve, 6000));

      const mockResult: SpecializationTestResult = {
        frontend: 82,
        backend: 67,
        datasci: 54,
      };

      if (onFinish) {
        onFinish(mockResult);
      }

      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrimaryClick = () => {
    if (isLastStep) {
      void handleSubmit();
      return;
    }

    handleNext();
  };

  const handleClose = () => {
    setCurrentIndex(0);
    setAnswers({});
    setFreeText("");
    setIsSubmitting(false);
    setIsSuccess(false);
    onClose();
  };

  const renderStep = () => {
    if (isSuccess) {
      return <SuccessStep onClose={handleClose} />;
    }

    if (isLastStep) {
      return <FinalStep freeText={freeText} onChangeFreeText={setFreeText} />;
    }

    const question = questions[currentIndex];
    const selectedValues = answers[question.id] ?? [];

    return (
      <QuestionStep
        question={question}
        totalSteps={totalSteps}
        currentIndex={currentIndex}
        selectedValues={selectedValues}
        onChangeSingle={handleSingleChange}
        onChangeMultiple={handleMultipleChange}
      />
    );
  };

  const primaryButtonText = isSuccess ? "Закрыть" : isLastStep ? "Отправить" : "Далее";

  const canGoBack = currentIndex > 0 && !isSubmitting && !isSuccess;

  const footer = isSuccess ? (
    <Button type="primary" onClick={handleClose}>
      Закрыть
    </Button>
  ) : (
    <div className="flex w-full items-center justify-between">
      <Button onClick={handlePrev} disabled={!canGoBack} type="default">
        Назад
      </Button>
      <Button type="primary" onClick={handlePrimaryClick} loading={isSubmitting}>
        {primaryButtonText}
      </Button>
    </div>
  );

  const currentLoadingPhrase = loadingPhrases[loadingPhraseIndex];

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={footer}
      title={!isSuccess ? "Узнай свою специальность" : "Готово!"}
      width={760}
    >
      <div className="relative min-h-[360px]">
        <div className="flex h-full flex-col gap-5">
          {!isSuccess && !isLastStep && (
            <p className="text-xs text-slate-500">
              Ответьте на несколько вопросов, чтобы мы могли подобрать для вас подходящую
              специализацию.
            </p>
          )}
          {renderStep()}
        </div>

        <LoadingOverlay visible={isSubmitting && !isSuccess} phrase={currentLoadingPhrase} />
      </div>
    </Modal>
  );
};

export default SpecializationTest;

