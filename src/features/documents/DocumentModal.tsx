import { type FormEvent, useEffect, useState } from "react";
import type { Document } from "../../types";
import styles from "./DocumentModal.module.css";

type DocumentFormValues = {
  content: string;
  title: string;
};

type DocumentModalProps = {
  document?: Document;
  mode: "create" | "edit";
  onClose: () => void;
  onDelete?: () => void;
  onSubmit: (values: DocumentFormValues) => void;
};

function getInitialValues(document: Document | undefined): DocumentFormValues {
  return {
    content: document?.content ?? "",
    title: document?.title ?? "",
  };
}

export function DocumentModal({
  document,
  mode,
  onClose,
  onDelete,
  onSubmit,
}: DocumentModalProps) {
  const [values, setValues] = useState<DocumentFormValues>(() =>
    getInitialValues(document),
  );
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(getInitialValues(document));
    setError("");
  }, [document]);

  function updateField<K extends keyof DocumentFormValues>(
    key: K,
    value: DocumentFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.title.trim()) {
      setError("문서 제목을 입력해 주세요.");
      return;
    }

    if (!values.content.trim()) {
      setError("문서 내용을 입력해 주세요.");
      return;
    }

    onSubmit({
      content: values.content.trim(),
      title: values.title.trim(),
    });
  }

  function handleDelete() {
    if (!onDelete) {
      return;
    }

    const confirmed = window.confirm("이 문서를 삭제할까요?");

    if (confirmed) {
      onDelete();
    }
  }

  return (
    <div className={styles.backdrop} role="presentation">
      <section
        aria-labelledby="document-modal-title"
        aria-modal="true"
        className={styles.modal}
        role="dialog"
      >
        <div className={styles.header}>
          <h2 id="document-modal-title">
            {mode === "create" ? "새 문서 작성" : "문서 수정"}
          </h2>
          <button className={styles.closeButton} onClick={onClose} type="button">
            닫기
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            <span>문서 제목</span>
            <input
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="문서 제목"
              type="text"
              value={values.title}
            />
          </label>

          <label>
            <span>문서 내용</span>
            <textarea
              onChange={(event) => updateField("content", event.target.value)}
              placeholder="문서 내용을 입력하세요"
              rows={12}
              value={values.content}
            />
          </label>

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            {mode === "edit" && (
              <button
                className={styles.dangerButton}
                onClick={handleDelete}
                type="button"
              >
                삭제
              </button>
            )}
            <button className={styles.secondaryButton} onClick={onClose} type="button">
              취소
            </button>
            <button className={styles.primaryButton} type="submit">
              저장
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
