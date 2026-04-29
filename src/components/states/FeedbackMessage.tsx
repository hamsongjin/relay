import styles from "./FeedbackMessage.module.css";

type FeedbackMessageProps = {
  message: string;
};

export function FeedbackMessage({ message }: FeedbackMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <p className={styles.feedback} role="status">
      {message}
    </p>
  );
}
