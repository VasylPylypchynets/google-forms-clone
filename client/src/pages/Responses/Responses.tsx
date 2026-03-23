import { useParams, Link } from "react-router-dom";
import {
  useGetResponsesQuery,
  useGetFormByIdQuery,
} from "../../store/generated";
import styles from "./Responses.module.scss";

export const Responses = () => {
  const { id } = useParams<{ id: string }>();
  const { data: formData } = useGetFormByIdQuery({ id: id! });
  const { data: respData, isLoading } = useGetResponsesQuery({ formId: id! });

  return (
    <div className={styles.responses}>
      <header className={styles.responses__header}>
        <Link to="/" className={styles.responses__back}>
          ← Back to Home
        </Link>
        <h1 className={styles.responses__title}>
          Responses: {formData?.form?.title || "..."}
        </h1>
      </header>

      <main className={styles.responses__content}>
        {isLoading && (
          <div className={styles.responses__status}>Loading...</div>
        )}

        {!isLoading && (
          <>
            {respData?.responses?.length === 0 ? (
              <div className={styles.responses__status}>No answers yet.</div>
            ) : (
              <div className={styles.responses__list}>
                {respData?.responses.map((resp, idx) => (
                  <article key={resp.id} className={styles.responses__card}>
                    <h3 className={styles.responses__cardTitle}>
                      Answer №{idx + 1}
                    </h3>
                    <div className={styles.responses__answers}>
                      {resp.answers.map((answer) => {
                        const question = formData?.form?.questions.find(
                          (q) => q.id === answer.questionId,
                        );

                        let valueLabel = answer.value;

                        if (typeof valueLabel === "string") {
                          if (
                            valueLabel.startsWith("[") &&
                            valueLabel.endsWith("]")
                          ) {
                            try {
                              const parsed = JSON.parse(valueLabel);
                              if (Array.isArray(parsed)) {
                                valueLabel = parsed.join(", ");
                              }
                            } catch {
                              console.error("Invalid JSON");
                            }
                          }
                        }

                        return (
                          <div
                            key={answer.questionId}
                            className={styles.responses__answer}
                          >
                            <span className={styles.responses__questionText}>
                              {question?.title}:
                            </span>
                            <span className={styles.responses__valueText}>
                              {valueLabel}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};
