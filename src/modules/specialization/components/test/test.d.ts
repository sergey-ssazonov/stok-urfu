export type TestQuestionOption = {
  id: string;
  text: string;
};

export type TestQuestion = {
  id: string;
  text: string;
  multiple?: boolean;
  options: TestQuestionOption[];
};

export type SpecializationTestResult = Record<string, number>;

export type SpecializationTestProps = {
  open: boolean;
  onClose: () => void;
  questions: TestQuestion[];
  onFinish?: (result: SpecializationTestResult) => void;
};

export type SuccessStepProps = {
  onClose: () => void;
};

export type FinalStepProps = {
  freeText: string;
  onChangeFreeText: (value: string) => void;
};

export type QuestionStepProps = {
  question: TestQuestion;
  totalSteps: number;
  currentIndex: number;
  selectedValues: string[];
  onChangeSingle: (questionId: string, value: string) => void;
  onChangeMultiple: (questionId: string, value: string[]) => void;
};

export type LoadingOverlayProps = {
  visible: boolean;
  phrase: string;
};

