import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TASK_STATUS_LABELS } from "../../types";
import type { Task } from "../../types";
import { formatShortDate, getToday } from "../../utils/date";
import { isDueSoonTask, isPastDueTask } from "../../utils/tasks";
import styles from "./TaskCard.module.css";

type TaskCardProps = {
  assigneeName: string;
  isDragging: boolean;
  onSelect: () => void;
  task: Task;
};

export function TaskCard({ assigneeName, isDragging, onSelect, task }: TaskCardProps) {
  const today = getToday();
  const isPastDue = isPastDueTask(task, today);
  const isDueSoon = isDueSoonTask(task, today);
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: task.id,
    data: {
      status: task.status,
      type: "task",
    },
  });
  const cardStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      className={[
        styles.card,
        isDragging ? styles.dragging : "",
        isPastDue ? styles.pastDue : "",
        isDueSoon ? styles.dueSoon : "",
      ].join(" ")}
      ref={setNodeRef}
      onClick={onSelect}
      style={cardStyle}
      {...attributes}
      {...listeners}
    >
      <div className={styles.top}>
        <h3>{task.title}</h3>
        <span className={`${styles.statusChip} ${styles[task.status]}`}>
          {TASK_STATUS_LABELS[task.status]}
        </span>
      </div>
      <div className={styles.meta}>
        <span>{assigneeName}</span>
        <span className={isPastDue || isDueSoon ? styles.deadline : undefined}>
          {isPastDue ? "마감 지남" : isDueSoon ? "마감 임박" : "마감"} ·{" "}
          {formatShortDate(task.dueDate)}
        </span>
      </div>
    </article>
  );
}
