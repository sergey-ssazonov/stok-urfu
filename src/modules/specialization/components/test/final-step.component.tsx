"use client";

import React, { FC } from "react";
import { Input } from "antd";
import type { FinalStepProps } from "./test";

const { TextArea } = Input;

const FinalStep: FC<FinalStepProps> = ({ freeText, onChangeFreeText }) => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-slate-700">
        Вы можете дополнить свои ответы, и AI‑помощник поможет вам выбрать вашу специализацию.
      </p>
      <TextArea
        rows={4}
        value={freeText}
        onChange={(e) => onChangeFreeText(e.target.value)}
        placeholder="Опишите ваши интересы, опыт и предпочтения"
      />
    </div>
  );
};

export default FinalStep;

