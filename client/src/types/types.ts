import type { QuestionType } from "../store/generated";

export type ClientQuestion = {
  id: string;
  title: string;
  type: QuestionType;
  options: string[];
};

export type AnswerMap = Record<string, string | string[]>;
