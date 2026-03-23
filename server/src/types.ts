export type QuestionType = "TEXT" | "MULTIPLE_CHOICE" | "CHECKBOX" | "DATE";

export interface IQuestion {
  id: string;
  title: string;
  type: QuestionType;
  options?: string[];
}

export interface IForm {
  id: string;
  title: string;
  description?: string;
  questions: IQuestion[];
}

export interface IAnswer {
  questionId: string;
  value: string;
}

export interface IResponse {
  id: string;
  formId: string;
  answers: IAnswer[];
}

export interface CreateFormArgs {
  title: string;
  description?: string;
  questions?: Array<{
    title: string;
    type: QuestionType;
    options?: (string | null)[];
  }>;
}

export interface SubmitResponseArgs {
  formId: string;
  answers: Array<{
    questionId: string;
    value: string;
  }>;
}

export interface IDatabase {
  forms: IForm[];
  responses: IResponse[];
}