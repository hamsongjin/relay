import styles from "./LoadingState.module.css";

type LoadingStateProps = {
  title: string;
  description: string;
};

export function LoadingState({ title, description }: LoadingStateProps) {
  return (
    <section className={styles.loading} aria-live="polite" aria-busy="true">
      <span className={styles.indicator} aria-hidden="true" />
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </section>
  );
}
