import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className={styles.header}>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
