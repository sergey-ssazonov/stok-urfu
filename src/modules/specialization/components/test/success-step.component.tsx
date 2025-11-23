"use client";

import { FC } from "react";

const SuccessStep: FC = () => {
  return (
    <div className="flex h-full flex-col gap-4">
      <p className="text-sm text-slate-700">
        Мы проанализировали ваши ответы. В карточках специализаций появились проценты рекомендации.
      </p>
    </div>
  );
};

export default SuccessStep;

