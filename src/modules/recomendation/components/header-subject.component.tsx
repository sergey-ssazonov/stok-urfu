import React, { FC } from 'react';

type TSubjectVariant = 'required' | 'elective';

type TSubjectProps = {
  title: string;
  variant: TSubjectVariant;
};

const HeaderSubject: FC<TSubjectProps> = ({ title, variant }) => {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-neutral-900">{title}</span>
      <div className="h-px flex-1 border-t border-dashed border-neutral-300" />
      <span className="whitespace-nowrap text-xs uppercase tracking-wide text-neutral-500">
        {variant === 'required' ? 'обязательный' : 'элективный'}
      </span>
    </div>
  );
};

export default HeaderSubject;
