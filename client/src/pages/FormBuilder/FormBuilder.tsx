import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useCreateFormMutation,
  QuestionType,
  type QuestionInput,
} from "../../store/generated";
import styles from "./FormBuilder.module.scss";
import type { ClientQuestion } from "../../types/types";
import { initialQuestion } from "../../utils/formHelpers";


export const FormBuilder = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<ClientQuestion[]>([]);
  const [createForm, { isLoading }] = useCreateFormMutation();
  const navigate = useNavigate();

  const addQuestion = (type: QuestionType) => {
    setQuestions((prev) => [...prev, initialQuestion(type)]);
  };

  const updateQuestion = (id: string, next: Partial<ClientQuestion>) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, ...next } : q)),
    );
  };

  const removeQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const moveQuestion = (id: string, direction: -1 | 1) => {
    setQuestions((prev) => {
      const index = prev.findIndex((q) => q.id === id);
      if (index < 0) return prev;
      const newIndex = index + direction;
      if (newIndex < 0 || newIndex >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[newIndex]] = [copy[newIndex], copy[index]];
      return copy;
    });
  };

  const handleSave = async () => {
    if (!title.trim()) {
      alert("Add title");
      return;
    }

    if (questions.length === 0) {
      alert("Add questions");
      return;
    }

    const questionsToCreate: QuestionInput[] = questions.map((q) => ({
      title: q.title.trim(),
      type: q.type,
      options:
        q.type === QuestionType.Text || q.type === QuestionType.Date
          ? []
          : q.options.filter(Boolean),
    }));

    await createForm({
      title: title.trim(),
      description: description.trim(),
      questions: questionsToCreate,
    }).unwrap();

    navigate("/");
  };

  return (
    <div className={styles.builder}>
      <Link to="/" className={styles.builder__back}>
        ← Back home
      </Link>
      <div
        className={`${styles.builder__card} ${styles["builder__card--header"]}`}
      >
        <input
          className={styles.builder__inputMain}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className={styles.builder__inputSecondary}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className={styles.builder__questions}>
        {questions.map((q) => (
          <div key={q.id} className={styles.builder__card}>
            <div className={styles.builder__field}>
              <label className={styles.builder__label}>Questions</label>
              <input
                className={styles.builder__input}
                value={q.title}
                onChange={(e) =>
                  updateQuestion(q.id, { title: e.target.value })
                }
              />
            </div>

            <div className={styles.builder__field}>
              <label className={styles.builder__label}>Type</label>
              <select
                className={styles.builder__select}
                value={q.type}
                onChange={(e) => {
                  const nextType = e.target.value as QuestionType;
                  updateQuestion(q.id, {
                    type: nextType,
                    options:
                      nextType === QuestionType.Text ||
                      nextType === QuestionType.Date
                        ? []
                        : q.options.length > 0
                          ? q.options
                          : ["Option 1"],
                  });
                }}
              >
                <option value={QuestionType.Text}>Text</option>
                <option value={QuestionType.MultipleChoice}>
                  Single Choice
                </option>
                <option value={QuestionType.Checkbox}>Checkbox</option>
                <option value={QuestionType.Date}>Date</option>
              </select>
            </div>

            {(q.type === QuestionType.MultipleChoice ||
              q.type === QuestionType.Checkbox) && (
              <div className={styles.builder__options}>
                <label className={styles.builder__label}>Answer options</label>
                <ul className={styles.builder__optionsList}>
                  {q.options.map((option, index) => (
                    <li
                      key={`${q.id}-${index}`}
                      className={styles.builder__optionItem}
                    >
                      <input
                        className={styles.builder__input}
                        value={option}
                        onChange={(e) => {
                          const next = [...q.options];
                          next[index] = e.target.value;
                          updateQuestion(q.id, { options: next });
                        }}
                      />
                      <button
                        type="button"
                        className={styles.builder__btnRemove}
                        onClick={() => {
                          updateQuestion(q.id, {
                            options: q.options.filter(
                              (_, idx2) => idx2 !== index,
                            ),
                          });
                        }}
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={styles.builder__btnAdd}
                  onClick={() =>
                    updateQuestion(q.id, { options: [...q.options, ""] })
                  }
                >
                  + Add option
                </button>
              </div>
            )}

            <div className={styles.builder__actions}>
              <div className={styles.builder__moveGroup}>
                <button type="button" onClick={() => moveQuestion(q.id, -1)}>
                  ↑
                </button>
                <button type="button" onClick={() => moveQuestion(q.id, 1)}>
                  ↓
                </button>
              </div>
              <button
                type="button"
                className={styles.builder__btnDelete}
                onClick={() => removeQuestion(q.id)}
              >
                Delete question
              </button>
            </div>
          </div>
        ))}
      </div>

      <footer className={styles.builder__controls}>
        <div className={styles.builder__addGroup}>
          <button type="button" onClick={() => addQuestion(QuestionType.Text)}>
            + Text
          </button>
          <button
            type="button"
            onClick={() => addQuestion(QuestionType.MultipleChoice)}
          >
            + Choice
          </button>
          <button
            type="button"
            onClick={() => addQuestion(QuestionType.Checkbox)}
          >
            + Checkbox
          </button>
          <button type="button" onClick={() => addQuestion(QuestionType.Date)}>
            + Date
          </button>
        </div>

        <button
          className={`${styles.builder__btnSave} ${isLoading ? styles["builder__btnSave--loading"] : ""}`}
          onClick={handleSave}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Save form"}
        </button>
      </footer>
    </div>
  );
};
