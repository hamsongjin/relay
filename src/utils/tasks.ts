import type { Member, Task } from "../types";
import { parseDateOnly } from "./date";

export function isPastDueTask(task: Task, today: Date) {
  return task.status !== "done" && parseDateOnly(task.dueDate) < today;
}

export function isDueSoonTask(task: Task, today: Date) {
  if (task.status === "done" || isPastDueTask(task, today)) {
    return false;
  }

  const diffTime = parseDateOnly(task.dueDate).getTime() - today.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  return diffDays >= 0 && diffDays <= 3;
}

export function getDoneTaskCount(tasks: Task[]) {
  return tasks.filter((task) => task.status === "done").length;
}

export function getCompletionRate(tasks: Task[]) {
  if (tasks.length === 0) {
    return 0;
  }

  return Math.round((getDoneTaskCount(tasks) / tasks.length) * 100);
}

export function getRecentTasks(tasks: Task[], limit: number) {
  return [...tasks]
    .sort(
      (first, second) =>
        new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime(),
    )
    .slice(0, limit);
}

export function getMemberTaskSummaries(members: Member[], tasks: Task[]) {
  return members
    .map((member) => {
      const assignedTasks = tasks.filter((task) => task.assigneeId === member.id);

      return {
        member,
        assignedTaskCount: assignedTasks.length,
        doneTaskCount: getDoneTaskCount(assignedTasks),
      };
    })
    .filter((item) => item.assignedTaskCount > 0);
}
