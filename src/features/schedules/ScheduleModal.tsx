import { type FormEvent, useEffect, useState } from "react";
import type { Schedule } from "../../types";
import styles from "./ScheduleModal.module.css";

type ScheduleFormValues = {
  date: string;
  description: string;
  title: string;
};

type ScheduleModalProps = {
  mode: "create" | "edit";
  onClose: () => void;
  onDelete?: () => void;
  onSubmit: (values: ScheduleFormValues) => void;
  schedule?: Schedule;
};

function getInitialValues(schedule: Schedule | undefined): ScheduleFormValues {
  return {
    date: schedule?.date ?? "",
    description: schedule?.description ?? "",
    title: schedule?.title ?? "",
  };
}

export function ScheduleModal({
  mode,
  onClose,
  onDelete,
  onSubmit,
  schedule,
}: ScheduleModalProps) {
  const [values, setValues] = useState<ScheduleFormValues>(() =>
    getInitialValues(schedule),
  );
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(getInitialValues(schedule));
    setError("");
  }, [schedule]);

  function updateField<K extends keyof ScheduleFormValues>(
    key: K,
    value: ScheduleFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.title.trim()) {
      setError("일정 제목을 입력해 주세요.");
      return;
    }

    if (!values.date) {
      setError("일정 날짜를 선택해 주세요.");
      return;
    }

    if (!values.description.trim()) {
      setError("설명을 입력해 주세요.");
      return;
    }

    onSubmit({
      date: values.date,
      description: values.description.trim(),
      title: values.title.trim(),
    });
  }

  function handleDelete() {
    if (!onDelete) {
      return;
    }

    const confirmed = window.confirm("이 일정을 삭제할까요?");

    if (confirmed) {
      onDelete();
    }
  }

  return (
    <div className={styles.backdrop} role="presentation">
      <section
        aria-labelledby="schedule-modal-title"
        aria-modal="true"
        className={styles.modal}
        role="dialog"
      >
        <div className={styles.header}>
          <h2 id="schedule-modal-title">
            {mode === "create" ? "새 일정 생성" : "일정 수정"}
          </h2>
          <button className={styles.closeButton} onClick={onClose} type="button">
            닫기
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            <span>일정 제목</span>
            <input
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="일정 제목"
              type="text"
              value={values.title}
            />
          </label>

          <label>
            <span>일정 날짜</span>
            <input
              onChange={(event) => updateField("date", event.target.value)}
              type="date"
              value={values.date}
            />
          </label>

          <label>
            <span>설명</span>
            <textarea
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="일정 설명"
              rows={4}
              value={values.description}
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
