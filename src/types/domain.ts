export const PROJECT_STATUSES = [
  "planned",
  "in-progress",
  "done",
  "on-hold",
] as const;

export const TASK_STATUSES = ["todo", "in-progress", "review", "done"] as const;

export const TASK_PRIORITIES = ["low", "medium", "high", "urgent"] as const;

export const DEADLINE_STATUSES = ["past-due", "due-soon"] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export type TaskStatus = (typeof TASK_STATUSES)[number];

export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export type DeadlineStatus = (typeof DEADLINE_STATUSES)[number];

export type Id = string;

export type ISODateString = string;

export type Project = {
  id: Id;
  name: string;
  description: string;
  status: ProjectStatus;
  startDate: ISODateString;
  endDate: ISODateString;
  createdAt: ISODateString;
};

export type Task = {
  id: Id;
  projectId: Project["id"];
  title: string;
  description: string;
  assigneeId: Member["id"];
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type Member = {
  id: Id;
  name: string;
  role: string;
  avatarColor: string;
};

export type Schedule = {
  id: Id;
  projectId: Project["id"];
  title: string;
  date: ISODateString;
  description: string;
};

export type Document = {
  id: Id;
  projectId: Project["id"];
  title: string;
  content: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export const PROJECT_STATUS_LABELS = {
  planned: "계획 중",
  "in-progress": "진행 중",
  done: "완료",
  "on-hold": "보류",
} satisfies Record<ProjectStatus, string>;

export const TASK_STATUS_LABELS = {
  todo: "할 일",
  "in-progress": "진행 중",
  review: "검토",
  done: "완료",
} satisfies Record<TaskStatus, string>;

export const TASK_PRIORITY_LABELS = {
  low: "낮음",
  medium: "보통",
  high: "높음",
  urgent: "긴급",
} satisfies Record<TaskPriority, string>;

export const DEADLINE_STATUS_LABELS = {
  "past-due": "마감일이 지난 업무",
  "due-soon": "마감 임박 업무",
} satisfies Record<DeadlineStatus, string>;
