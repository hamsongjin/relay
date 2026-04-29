import styles from "./ErrorState.module.css";

type ErrorStateProps = {
  title: string;
  description: string;
};

export function ErrorState({ title, description }: ErrorStateProps) {
  return (
    <section className={styles.error} role="alert">
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}
