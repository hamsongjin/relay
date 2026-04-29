import { create } from "zustand";
import {
  mockDocuments,
  mockMembers,
  mockProjects,
  mockSchedules,
  mockTasks,
} from "../data";
import type { Document, Member, Project, Schedule, Task, TaskStatus } from "../types";

type TaskFormData = {
  assigneeId: Task["assigneeId"];
  description: Task["description"];
  dueDate: Task["dueDate"];
  status: TaskStatus;
  title: Task["title"];
};

type ScheduleFormData = {
  date: Schedule["date"];
  description: Schedule["description"];
  title: Schedule["title"];
};

type DocumentFormData = {
  content: Document["content"];
  title: Document["title"];
};

type AppState = {
  projects: Project[];
  tasks: Task[];
  schedules: Schedule[];
  documents: Document[];
  members: Member[];
  createTask: (projectId: Project["id"], taskData: TaskFormData) => void;
  updateTask: (taskId: Task["id"], taskData: TaskFormData) => void;
  deleteTask: (taskId: Task["id"]) => void;
  createSchedule: (
    projectId: Project["id"],
    scheduleData: ScheduleFormData,
  ) => void;
  updateSchedule: (
    scheduleId: Schedule["id"],
    scheduleData: ScheduleFormData,
  ) => void;
  deleteSchedule: (scheduleId: Schedule["id"]) => void;
  createDocument: (
    projectId: Project["id"],
    documentData: DocumentFormData,
  ) => void;
  updateDocument: (
    documentId: Document["id"],
    documentData: DocumentFormData,
  ) => void;
  deleteDocument: (documentId: Document["id"]) => void;
  moveTask: (taskId: Task["id"], status: TaskStatus, targetIndex: number) => void;
};

function createEntityId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getNowIso() {
  return new Date().toISOString();
}

function insertTaskAtStatus(
  tasks: Task[],
  movedTask: Task,
  targetIndex: number,
) {
  const remainingTasks = tasks.filter((task) => task.id !== movedTask.id);
  const statusTasks = remainingTasks.filter(
    (task) =>
      task.projectId === movedTask.projectId && task.status === movedTask.status,
  );
  const insertAfterTask = statusTasks[targetIndex - 1];
  const insertBeforeTask = statusTasks[targetIndex];
  const insertIndex = insertBeforeTask
    ? remainingTasks.findIndex((task) => task.id === insertBeforeTask.id)
    : insertAfterTask
      ? remainingTasks.findIndex((task) => task.id === insertAfterTask.id) + 1
      : remainingTasks.findIndex(
          (task) =>
            task.projectId === movedTask.projectId && task.status !== movedTask.status,
        );

  if (insertIndex === -1) {
    return [...remainingTasks, movedTask];
  }

  return [
    ...remainingTasks.slice(0, insertIndex),
    movedTask,
    ...remainingTasks.slice(insertIndex),
  ];
}

export const useAppStore = create<AppState>((set) => ({
  projects: [...mockProjects],
  tasks: [...mockTasks],
  schedules: [...mockSchedules],
  documents: [...mockDocuments],
  members: [...mockMembers],
  createTask: (projectId, taskData) => {
    set((state) => {
      const now = getNowIso();
      const nextTask: Task = {
        id: createEntityId("task"),
        projectId,
        title: taskData.title,
        description: taskData.description,
        assigneeId: taskData.assigneeId,
        status: taskData.status,
        priority: "medium",
        dueDate: taskData.dueDate,
        createdAt: now,
        updatedAt: now,
      };

      return { tasks: [...state.tasks, nextTask] };
    });
  },
  updateTask: (taskId, taskData) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: taskData.title,
              description: taskData.description,
              assigneeId: taskData.assigneeId,
              status: taskData.status,
              dueDate: taskData.dueDate,
              updatedAt: getNowIso(),
            }
          : task,
      ),
    }));
  },
  deleteTask: (taskId) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== taskId),
    }));
  },
  createSchedule: (projectId, scheduleData) => {
    set((state) => ({
      schedules: [
        ...state.schedules,
        {
          id: createEntityId("schedule"),
          projectId,
          title: scheduleData.title,
          date: scheduleData.date,
          description: scheduleData.description,
        },
      ],
    }));
  },
  updateSchedule: (scheduleId, scheduleData) => {
    set((state) => ({
      schedules: state.schedules.map((schedule) =>
        schedule.id === scheduleId
          ? {
              ...schedule,
              title: scheduleData.title,
              date: scheduleData.date,
              description: scheduleData.description,
            }
          : schedule,
      ),
    }));
  },
  deleteSchedule: (scheduleId) => {
    set((state) => ({
      schedules: state.schedules.filter((schedule) => schedule.id !== scheduleId),
    }));
  },
  createDocument: (projectId, documentData) => {
    set((state) => {
      const now = getNowIso();

      return {
        documents: [
          ...state.documents,
          {
            id: createEntityId("document"),
            projectId,
            title: documentData.title,
            content: documentData.content,
            createdAt: now,
            updatedAt: now,
          },
        ],
      };
    });
  },
  updateDocument: (documentId, documentData) => {
    set((state) => ({
      documents: state.documents.map((document) =>
        document.id === documentId
          ? {
              ...document,
              title: documentData.title,
              content: documentData.content,
              updatedAt: getNowIso(),
            }
          : document,
      ),
    }));
  },
  deleteDocument: (documentId) => {
    set((state) => ({
      documents: state.documents.filter((document) => document.id !== documentId),
    }));
  },
  moveTask: (taskId, status, targetIndex) => {
    set((state) => {
      const movingTask = state.tasks.find((task) => task.id === taskId);

      if (!movingTask) {
        return state;
      }

      const movedTask = {
        ...movingTask,
        status,
        updatedAt: getNowIso(),
      };

      return { tasks: insertTaskAtStatus(state.tasks, movedTask, targetIndex) };
    });
  },
}));
