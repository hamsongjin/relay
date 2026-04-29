import { type FormEvent, useEffect, useState } from "react";
import type { Member, Task, TaskStatus } from "../../types";
import { TASK_STATUS_LABELS, TASK_STATUSES } from "../../types";
import styles from "./TaskModal.module.css";

type TaskFormValues = {
  assigneeId: string;
  description: string;
  dueDate: string;
  status: TaskStatus;
  title: string;
};

type TaskModalProps = {
  members: Member[];
  mode: "create" | "edit";
  onClose: () => void;
  onDelete?: () => void;
  onSubmit: (values: TaskFormValues) => void;
  task?: Task;
};

function getInitialValues(task: Task | undefined, members: Member[]): TaskFormValues {
  return {
    assigneeId: task?.assigneeId ?? members[0]?.id ?? "",
    description: task?.description ?? "",
    dueDate: task?.dueDate ?? "",
    status: task?.status ?? "todo",
    title: task?.title ?? "",
  };
}

export function TaskModal({
  members,
  mode,
  onClose,
  onDelete,
  onSubmit,
  task,
}: TaskModalProps) {
  const [values, setValues] = useState<TaskFormValues>(() =>
    getInitialValues(task, members),
  );
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(getInitialValues(task, members));
    setError("");
  }, [members, task]);

  function updateField<K extends keyof TaskFormValues>(
    key: K,
    value: TaskFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.title.trim()) {
      setError("제목을 입력해 주세요.");
      return;
    }

    if (!values.description.trim()) {
      setError("설명을 입력해 주세요.");
      return;
    }

    if (!values.assigneeId) {
      setError("담당자를 선택해 주세요.");
      return;
    }

    if (!values.dueDate) {
      setError("마감일을 선택해 주세요.");
      return;
    }

    onSubmit({
      ...values,
      description: values.description.trim(),
      title: values.title.trim(),
    });
  }

  function handleDelete() {
    if (!onDelete) {
      return;
    }

    const confirmed = window.confirm("이 업무를 삭제할까요?");

    if (confirmed) {
      onDelete();
    }
  }

  return (
    <div className={styles.backdrop} role="presentation">
      <section
        aria-labelledby="task-modal-title"
        aria-modal="true"
        className={styles.modal}
        role="dialog"
      >
        <div className={styles.header}>
          <h2 id="task-modal-title">
            {mode === "create" ? "새 업무 생성" : "업무 수정"}
          </h2>
          <button className={styles.iconButton} onClick={onClose} type="button">
            닫기
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            <span>제목</span>
            <input
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="업무 제목"
              type="text"
              value={values.title}
            />
          </label>

          <label>
            <span>설명</span>
            <textarea
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="업무 설명"
              rows={4}
              value={values.description}
            />
          </label>

          <div className={styles.row}>
            <label>
              <span>담당자</span>
              <select
                onChange={(event) => updateField("assigneeId", event.target.value)}
                value={values.assigneeId}
              >
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>상태</span>
              <select
                onChange={(event) =>
                  updateField("status", event.target.value as TaskStatus)
                }
                value={values.status}
              >
                {TASK_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {TASK_STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <span>마감일</span>
            <input
              onChange={(event) => updateField("dueDate", event.target.value)}
              type="date"
              value={values.dueDate}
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
