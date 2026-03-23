import { useGetFormsQuery } from "../../store/generated";
import { Link } from "react-router-dom";
import styles from "./Home.module.scss";

export const Home = () => {
  const { data, isLoading, isError } = useGetFormsQuery();
  const forms = data?.forms || [];

  return (
    <div className={styles.home}>
      <header className={styles.home__header}>
        <h1 className={styles.home__title}>Google Forms Lite Clone</h1>
        <Link to="/forms/new" className={styles.home__btn}>
          Create new form
        </Link>
      </header>

      <main className={styles.home__content}>
        {isLoading && (
          <div className={styles.home__status}>
            <p>Loading...</p>
          </div>
        )}

        {isError && !isLoading && (
          <div
            className={`${styles.home__status} ${styles["home__status--error"]}`}
          >
            <p>Can not load forms.</p>
            <button
              onClick={() => window.location.reload()}
              className={styles.home__retry}
            >
              Reload
            </button>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            {forms.length === 0 ? (
              <div className={styles.home__status}>
                <p>List is empty.</p>
              </div>
            ) : (
              <ul className={styles.home__list}>
                {forms.map((f) => (
                  <li key={f.id} className={styles.home__item}>
                    <div className={styles.home__info}>
                      <h3 className={styles.home__itemTitle}>
                        {f.title || "Without title"}
                      </h3>
                      <p className={styles.home__itemDesc}>
                        {f.description || "Without description"}
                      </p>
                    </div>

                    <div className={styles.home__actions}>
                      <Link
                        to={`/forms/${f.id}/fill`}
                        className={`${styles.home__link} ${styles["home__link--fill"]}`}
                      >
                        Fill form
                      </Link>
                      <Link
                        to={`/forms/${f.id}/responses`}
                        className={`${styles.home__link} ${styles["home__link--resp"]}`}
                      >
                        Responses
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>
    </div>
  );
};
