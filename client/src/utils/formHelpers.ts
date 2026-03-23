import { QuestionType } from "../store/generated";
import type { ClientQuestion } from "../types/types";
import { v4 as uuidv4 } from "uuid";

export const initialQuestion = (type: QuestionType): ClientQuestion => ({
  id: uuidv4(),
  title: "New question",
  type,
  options: type === QuestionType.Text ? [] : ["Option 1"],
});
