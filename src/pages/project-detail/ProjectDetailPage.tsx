import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageHeader } from "../../components/layout/PageHeader";
import { ErrorState } from "../../components/states/ErrorState";
import { FeedbackMessage } from "../../components/states/FeedbackMessage";
import { LoadingState } from "../../components/states/LoadingState";
import { DocumentPanel } from "../../features/documents/DocumentPanel";
import { SchedulePanel } from "../../features/schedules/SchedulePanel";
import { KanbanBoard } from "../../features/tasks/KanbanBoard";
import { TaskModal } from "../../features/tasks/TaskModal";
import { useAppStore } from "../../store";
import {
  PROJECT_STATUS_LABELS,
  TASK_PRIORITY_LABELS,
  TASK_STATUS_LABELS,
} from "../../types";
import type { Task } from "../../types";
import { formatShortDate, getToday } from "../../utils/date";
import {
  getCompletionRate,
  getDoneTaskCount,
  getMemberTaskSummaries,
  getRecentTasks,
  isDueSoonTask,
  isPastDueTask,
} from "../../utils/tasks";
import styles from "./ProjectDetailPage.module.css";

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const [feedback, setFeedback] = useState("");
  const [taskModalMode, setTaskModalMode] = useState<"create" | "edit" | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<Task["id"] | null>(null);
  const projects = useAppStore((state) => state.projects);
  const tasks = useAppStore((state) => state.tasks);
  const schedules = useAppStore((state) => state.schedules);
  const documents = useAppStore((state) => state.documents);
  const members = useAppStore((state) => state.members);
  const createTask = useAppStore((state) => state.createTask);
  const updateTask = useAppStore((state) => state.updateTask);
  const deleteTask = useAppStore((state) => state.deleteTask);
  const createSchedule = useAppStore((state) => state.createSchedule);
  const updateSchedule = useAppStore((state) => state.updateSchedule);
  const deleteSchedule = useAppStore((state) => state.deleteSchedule);
  const createDocument = useAppStore((state) => state.createDocument);
  const updateDocument = useAppStore((state) => state.updateDocument);
  const deleteDocument = useAppStore((state) => state.deleteDocument);

  const project = projects.find((item) => item.id === projectId);
  const projectTasks = tasks.filter((task) => task.projectId === projectId);
  const projectSchedules = schedules.filter(
    (schedule) => schedule.projectId === projectId,
  );
  const projectDocuments = documents.filter(
    (document) => document.projectId === projectId,
  );
  const selectedTask = projectTasks.find((task) => task.id === selectedTaskId);
  const today = getToday();
  const doneTaskCount = getDoneTaskCount(projectTasks);
  const inProgressTaskCount = projectTasks.filter(
    (task) => task.status === "in-progress",
  ).length;
  const pastDueTaskCount = projectTasks.filter((task) =>
    isPastDueTask(task, today),
  ).length;
  const dueSoonTaskCount = projectTasks.filter((task) =>
    isDueSoonTask(task, today),
  ).length;
  const completionRate = getCompletionRate(projectTasks);
  const recentTasks = getRecentTasks(projectTasks, 5);
  const projectMembers = getMemberTaskSummaries(members, projectTasks);

  function closeTaskModal() {
    setTaskModalMode(null);
    setSelectedTaskId(null);
  }

  function runTaskAction(action: () => void, successMessage: string) {
    try {
      action();
      setFeedback(successMessage);
      closeTaskModal();
    } catch {
      setFeedback("업무를 저장하지 못했습니다. 입력값을 확인한 뒤 다시 시도해 주세요.");
    }
  }

  if (!projectId) {
    return (
      <>
        <PageHeader
          title="프로젝트 상세"
          description="프로젝트 기본 정보와 업무 현황을 확인하는 화면입니다."
        />
        <LoadingState
          title="프로젝트를 불러오는 중입니다"
          description="선택한 프로젝트 정보를 확인하고 있습니다."
        />
      </>
    );
  }

  if (!project) {
    return (
      <>
        <PageHeader
          title="프로젝트 상세"
          description="프로젝트 기본 정보와 업무 현황을 확인하는 화면입니다."
        />
        <ErrorState
          title="프로젝트를 찾을 수 없습니다"
          description="요청한 프로젝트가 목록에 없습니다. 프로젝트 목록에서 다시 선택해 주세요."
        />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={project.name}
        description={project.description}
      />
      <section className={styles.hero}>
        <div className={styles.heroMeta}>
          <span className={`${styles.status} ${styles[project.status]}`}>
            {PROJECT_STATUS_LABELS[project.status]}
          </span>
          <span className={styles.period}>
            {formatShortDate(project.startDate)} - {formatShortDate(project.endDate)}
          </span>
        </div>
        <div className={styles.progressHeader}>
          <span>프로젝트 완료율</span>
          <strong>{completionRate}%</strong>
        </div>
        <div className={styles.progressTrack} aria-label={`완료율 ${completionRate}%`}>
          <span className={styles.progressBar} style={{ width: `${completionRate}%` }} />
        </div>
      </section>

      <section className={styles.summaryGrid} aria-label="프로젝트 업무 요약">
        <article className={styles.summaryCard}>
          <span>진행 중 업무</span>
          <strong>{inProgressTaskCount}</strong>
        </article>
        <article className={styles.summaryCard}>
          <span>완료 업무</span>
          <strong>{doneTaskCount}</strong>
        </article>
        <article className={styles.summaryCard}>
          <span>마감일이 지난 업무</span>
          <strong className={pastDueTaskCount > 0 ? styles.dangerText : undefined}>
            {pastDueTaskCount}
          </strong>
        </article>
        <article className={styles.summaryCard}>
          <span>마감 임박 업무</span>
          <strong className={dueSoonTaskCount > 0 ? styles.warningText : undefined}>
            {dueSoonTaskCount}
          </strong>
        </article>
      </section>

      <div className={styles.boardToolbar}>
        <div>
          <h2>업무 관리</h2>
          <p>업무 카드를 선택해 수정하거나 상태별 진행 현황을 확인합니다.</p>
        </div>
      </div>

      {feedback && (
        <div className={styles.feedbackSlot}>
          <FeedbackMessage message={feedback} />
        </div>
      )}

      <KanbanBoard
        members={members}
        onCreateTask={() => setTaskModalMode("create")}
        onTaskSelect={(task) => {
          setSelectedTaskId(task.id);
          setTaskModalMode("edit");
        }}
        tasks={projectTasks}
      />

      <SchedulePanel
        onCreate={(values) => createSchedule(project.id, values)}
        onDelete={deleteSchedule}
        onUpdate={updateSchedule}
        schedules={projectSchedules}
      />

      <DocumentPanel
        documents={projectDocuments}
        onCreate={(values) => createDocument(project.id, values)}
        onDelete={deleteDocument}
        onUpdate={updateDocument}
      />

      <section className={styles.contentGrid}>
        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>최근 업데이트 업무</h2>
            <span>{recentTasks.length}개</span>
          </div>
          {recentTasks.length === 0 ? (
            <p className={styles.muted}>연결된 업무가 없습니다.</p>
          ) : (
            <ul className={styles.taskList}>
              {recentTasks.map((task) => (
                <li key={task.id}>
                  <div>
                    <strong>{task.title}</strong>
                    <span>
                      {TASK_STATUS_LABELS[task.status]} ·{" "}
                      {TASK_PRIORITY_LABELS[task.priority]} ·{" "}
                      {formatShortDate(task.dueDate)}
                    </span>
                  </div>
                  {isPastDueTask(task, today) && (
                    <span className={`${styles.deadlineChip} ${styles.pastDue}`}>
                      마감 지남
                    </span>
                  )}
                  {isDueSoonTask(task, today) && (
                    <span className={`${styles.deadlineChip} ${styles.dueSoon}`}>
                      마감 임박
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>팀원 요약</h2>
            <span>{projectMembers.length}명</span>
          </div>
          {projectMembers.length === 0 ? (
            <p className={styles.muted}>연결된 팀원이 없습니다.</p>
          ) : (
            <ul className={styles.memberList}>
              {projectMembers.map(({ member, assignedTaskCount, doneTaskCount }) => (
                <li key={member.id}>
                  <span
                    className={styles.avatar}
                    style={{ backgroundColor: member.avatarColor }}
                    aria-hidden="true"
                  />
                  <div>
                    <strong>{member.name}</strong>
                    <span>{member.role}</span>
                  </div>
                  <em>
                    {doneTaskCount}/{assignedTaskCount}
                  </em>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>

      <Link className={styles.backLink} to="/projects">
        프로젝트 목록으로 돌아가기
      </Link>

      {taskModalMode === "create" && (
        <TaskModal
          members={members}
          mode="create"
          onClose={closeTaskModal}
          onSubmit={(values) =>
            runTaskAction(() => createTask(project.id, values), "업무가 생성되었습니다.")
          }
        />
      )}

      {taskModalMode === "edit" && selectedTask && (
        <TaskModal
          members={members}
          mode="edit"
          onClose={closeTaskModal}
          onDelete={() =>
            runTaskAction(() => deleteTask(selectedTask.id), "업무가 삭제되었습니다.")
          }
          onSubmit={(values) =>
            runTaskAction(
              () => updateTask(selectedTask.id, values),
              "업무가 수정되었습니다.",
            )
          }
          task={selectedTask}
        />
      )}
    </>
  );
}
