import { useDroppable } from "@dnd-kit/core";
import type { Task, TaskStatus } from "../../types";
import { TaskCard } from "./TaskCard";
import styles from "./KanbanColumn.module.css";
import type { TaskCardItem } from "./types";

type KanbanColumnProps = {
  activeTaskId: Task["id"] | null;
  items: TaskCardItem[];
  label: string;
  onTaskSelect: (task: Task) => void;
  status: TaskStatus;
};

export function KanbanColumn({
  activeTaskId,
  items,
  label,
  onTaskSelect,
  status,
}: KanbanColumnProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: status,
    data: {
      status,
      type: "column",
    },
  });

  return (
    <article
      className={`${styles.column} ${isOver ? styles.isOver : ""}`}
      ref={setNodeRef}
    >
      <div className={styles.header}>
        <span className={`${styles.statusChip} ${styles[status]}`}>{label}</span>
        <strong>{items.length}</strong>
      </div>
      {items.length === 0 ? (
        <div className={styles.empty}>
          <strong>{label} 업무가 없습니다.</strong>
          <span>새 업무를 만들거나 기존 업무의 상태를 변경하면 이곳에 표시됩니다.</span>
        </div>
      ) : (
        <div className={styles.tasks}>
          {items.map(({ assigneeName, task }) => (
            <TaskCard
              assigneeName={assigneeName}
              isDragging={activeTaskId === task.id}
              key={task.id}
              onSelect={() => onTaskSelect(task)}
              task={task}
            />
          ))}
        </div>
      )}
    </article>
  );
}
