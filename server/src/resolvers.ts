import { v4 as uuidv4 } from "uuid";
import { db } from "./db.js";
import {
  IForm,
  IResponse,
  IQuestion,
  CreateFormArgs,
  SubmitResponseArgs,
} from "./types.js";

export const resolvers = {
  Query: {
    forms: () => db.forms,
    form: (_: unknown, { id }: { id: string }) =>
      db.forms.find((f) => f.id === id),
    responses: (_: unknown, { formId }: { formId: string }) =>
      db.responses.filter((r) => r.formId === formId),
  },
  Mutation: {
    createForm: (
      _: unknown,
      { title, description, questions }: CreateFormArgs,
    ) => {
      const newForm: IForm = {
        id: uuidv4(),
        title,
        description: description || undefined,
        questions: (questions || []).map(
          (q): IQuestion => ({
            id: uuidv4(),
            title: q.title,
            type: q.type,
            options:
              q.type === "TEXT" || q.type === "DATE"
                ? undefined
                : (q.options || []).filter((opt): opt is string => !!opt),
          }),
        ),
      };
      db.forms.push(newForm);
      return newForm;
    },
    submitResponse: (_: unknown, { formId, answers }: SubmitResponseArgs) => {
      const targetForm = db.forms.find((f) => f.id === formId);
      if (!targetForm) throw new Error(`Form with id ${formId} not found`);

      const newResponse: IResponse = {
        id: uuidv4(),
        formId,
        answers: (answers || []).map((a) => ({
          questionId: a.questionId,
          value: a.value,
        })),
      };
      db.responses.push(newResponse);
      return newResponse;
    },
  },
};
