"use client";

import React, { FC } from "react";
import { Checkbox, Radio } from "antd";
import type { QuestionStepProps } from "./test";

const QuestionStep: FC<QuestionStepProps> = ({
  question,
  totalSteps,
  currentIndex,
  selectedValues,
  onChangeSingle,
  onChangeMultiple,
}) => {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-baseline">
        <span className="text-base font-semibold">
          {currentIndex + 1}/{totalSteps}
        </span>
        &nbsp;&nbsp;
        <h3 className="text-base font-semibold">{question.text}</h3>
      </div>

      {question.multiple ? (
        <Checkbox.Group
          className="flex flex-col gap-3"
          value={selectedValues}
          onChange={(values) => onChangeMultiple(question.id, values as string[])}
        >
          {question.options.map((option) => (
            <div key={option.id}>
              <Checkbox value={option.id}>{option.text}</Checkbox>
            </div>
          ))}
        </Checkbox.Group>
      ) : (
        <Radio.Group
          className="flex flex-col gap-3"
          value={selectedValues[0] ?? null}
          onChange={(e) => onChangeSingle(question.id, e.target.value)}
        >
          {question.options.map((option) => (
            <div key={option.id}>
              <Radio value={option.id}>{option.text}</Radio>
            </div>
          ))}
        </Radio.Group>
      )}
    </div>
  );
};

export default QuestionStep;

