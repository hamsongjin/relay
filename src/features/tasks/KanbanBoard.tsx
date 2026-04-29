import {
  closestCorners,
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useMemo, useState } from "react";
import { useAppStore } from "../../store";
import { TASK_STATUS_LABELS, TASK_STATUSES } from "../../types";
import type { Member, Task, TaskStatus } from "../../types";
import { KanbanColumn } from "./KanbanColumn";
import styles from "./KanbanBoard.module.css";
import type { TaskCardItem } from "./types";

const BOARD_STATUSES = TASK_STATUSES;

type KanbanBoardProps = {
  tasks: Task[];
  members: Member[];
  onCreateTask: () => void;
  onTaskSelect: (task: Task) => void;
};

export function KanbanBoard({
  tasks,
  members,
  onCreateTask,
  onTaskSelect,
}: KanbanBoardProps) {
  const moveTask = useAppStore((state) => state.moveTask);
  const [activeTaskId, setActiveTaskId] = useState<Task["id"] | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    }),
  );
  const membersById = useMemo(
    () => new Map(members.map((member) => [member.id, member])),
    [members],
  );
  const boardItemsByStatus = useMemo(() => {
    const itemsByStatus = new Map<TaskStatus, TaskCardItem[]>(
      BOARD_STATUSES.map((status) => [status, []]),
    );

    tasks.forEach((task) => {
      const statusItems = itemsByStatus.get(task.status);

      if (!statusItems) {
        return;
      }

      statusItems.push({
        task,
        assigneeName: membersById.get(task.assigneeId)?.name ?? "담당자 없음",
      });
    });

    return itemsByStatus;
  }, [membersById, tasks]);
  const boardTaskCount = tasks.filter((task) =>
    BOARD_STATUSES.includes(task.status),
  ).length;

  function getColumnItems(status: TaskStatus) {
    return boardItemsByStatus.get(status) ?? [];
  }

  function getTaskStatus(taskId: Task["id"]) {
    return tasks.find((task) => task.id === taskId)?.status;
  }

  function handleDragStart(event: DragStartEvent) {
    setActiveTaskId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveTaskId(null);

    const activeId = String(event.active.id);
    const overId = event.over ? String(event.over.id) : null;

    if (!overId || activeId === overId) {
      return;
    }

    const targetStatus = BOARD_STATUSES.includes(overId as TaskStatus)
      ? (overId as TaskStatus)
      : getTaskStatus(overId);

    if (!targetStatus) {
      return;
    }

    const targetColumnItems = getColumnItems(targetStatus).filter(
      ({ task }) => task.id !== activeId,
    );
    const targetIndex = BOARD_STATUSES.includes(overId as TaskStatus)
      ? targetColumnItems.length
      : Math.max(
          targetColumnItems.findIndex(({ task }) => task.id === overId),
          0,
        );

    moveTask(activeId, targetStatus, targetIndex);
  }

  return (
    <section className={styles.boardSection} aria-labelledby="kanban-board-title">
      <div className={styles.header}>
        <div>
          <h2 id="kanban-board-title">업무 칸반 보드</h2>
          <span>{boardTaskCount}개 업무</span>
        </div>
        <button className={styles.primaryButton} onClick={onCreateTask} type="button">
          새 업무
        </button>
      </div>
      <DndContext
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
        sensors={sensors}
      >
        <div className={styles.board}>
          {BOARD_STATUSES.map((status) => {
            const statusItems = getColumnItems(status);

            return (
              <SortableContext
                items={statusItems.map(({ task }) => task.id)}
                key={status}
                strategy={verticalListSortingStrategy}
              >
                <KanbanColumn
                  activeTaskId={activeTaskId}
                  items={statusItems}
                  label={TASK_STATUS_LABELS[status]}
                  onTaskSelect={onTaskSelect}
                  status={status}
                />
              </SortableContext>
            );
          })}
        </div>
      </DndContext>
    </section>
  );
}
