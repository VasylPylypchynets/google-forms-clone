import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  useGetFormByIdQuery,
  useSubmitResponseMutation,
  QuestionType,
} from "../../store/generated";
import styles from "./FormFiller.module.scss";
import type { AnswerMap } from "../../types/types";


export const FormFiller = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useGetFormByIdQuery(
    { id: id ?? "" },
    { skip: !id },
  );
  const [submitResponse, { isLoading: isSubmitting }] =
    useSubmitResponseMutation();
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [status, setStatus] = useState<string>("");
  const navigate = useNavigate();

  const form = data?.form;

  const updateAnswer = (questionId: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const onSend = async () => {
    if (!form || !id) return;
    try {
      const payload = form.questions.map((q) => {
        const value = answers[q.id];
        if (q.type === QuestionType.Checkbox) {
          const items = Array.isArray(value)
            ? value
            : value
              ? [String(value)]
              : [];
          return { questionId: q.id, value: JSON.stringify(items) };
        }
        const asString = Array.isArray(value)
          ? value.join(", ")
          : String(value || "");
        return { questionId: q.id, value: asString };
      });

      await submitResponse({ formId: id, answers: payload }).unwrap();
      setStatus("success");
      setTimeout(() => navigate("/"), 1500);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className={styles.filler}>
      {isLoading && (
        <div className={styles.filler__status}>Loading form...</div>
      )}

      {(!id || isError || (!isLoading && !form)) && (
        <div
          className={`${styles.filler__status} ${styles["filler__status--error"]}`}
        >
          Form not found or error.
        </div>
      )}

      {form && !isLoading && (
        <div className={styles.filler__content}>
          <header className={styles.filler__header}>
            <h1 className={styles.filler__title}>{form.title}</h1>
            {form.description && (
              <p className={styles.filler__desc}>{form.description}</p>
            )}
          </header>

          <div className={styles.filler__list}>
            {form.questions.map((q) => (
              <div key={q.id} className={styles.filler__card}>
                <label className={styles.filler__label}>{q.title}</label>

                {q.type === QuestionType.Text && (
                  <input
                    className={styles.filler__input}
                    type="text"
                    placeholder="Your answer"
                    value={String(answers[q.id] || "")}
                    onChange={(e) => updateAnswer(q.id, e.target.value)}
                  />
                )}

                {q.type === QuestionType.Date && (
                  <input
                    className={styles.filler__input}
                    type="date"
                    value={String(answers[q.id] || "")}
                    onChange={(e) => updateAnswer(q.id, e.target.value)}
                  />
                )}
                {(q.type === QuestionType.MultipleChoice ||
                  q.type === QuestionType.Checkbox) && (
                  <div className={styles.filler__options}>
                    {q.options?.map((option, index) => {
                      if (!option) return null;
                      const isRadio = q.type === QuestionType.MultipleChoice;
                      const selectedValues = Array.isArray(answers[q.id])
                        ? answers[q.id]
                        : [];

                      return (
                        <label
                          key={index}
                          className={styles.filler__optionLabel}
                        >
                          <input
                            type={isRadio ? "radio" : "checkbox"}
                            name={q.id}
                            className={styles.filler__control}
                            checked={
                              isRadio
                                ? answers[q.id] === option
                                : selectedValues.includes(option)
                            }
                            onChange={(e) => {
                              if (isRadio) {
                                updateAnswer(q.id, option);
                              } else {
                                const nextValues = new Set<string>(
                                  selectedValues as string[],
                                );
                                if (e.target.checked) nextValues.add(option);
                                else nextValues.delete(option);
                                updateAnswer(q.id, Array.from(nextValues));
                              }
                            }}
                          />
                          <span className={styles.filler__optionText}>
                            {option}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          <footer className={styles.filler__footer}>
            <button
              onClick={onSend}
              className={styles.filler__submitBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send"}
            </button>

            {status === "success" && (
              <p
                className={`${styles.filler__msg} ${styles["filler__msg--success"]}`}
              >
                Thank you! Form submitted successfully.
              </p>
            )}
            {status === "error" && (
              <p
                className={`${styles.filler__msg} ${styles["filler__msg--error"]}`}
              >
                Error. Please try again.
              </p>
            )}
          </footer>
        </div>
      )}
    </div>
  );
};
