import { Link } from "react-router-dom";
import { EmptyState } from "../../components/states/EmptyState";
import { PageHeader } from "../../components/layout/PageHeader";
import { useAppStore } from "../../store";
import { PROJECT_STATUS_LABELS } from "../../types";
import { formatShortDate } from "../../utils/date";
import { getCompletionRate, getDoneTaskCount } from "../../utils/tasks";
import styles from "./ProjectListPage.module.css";

export function ProjectListPage() {
  const projects = useAppStore((state) => state.projects);
  const tasks = useAppStore((state) => state.tasks);

  return (
    <>
      <PageHeader
        title="프로젝트"
        description="프로젝트 목록과 기간, 상태, 완료율, 업무 수 요약을 확인하는 화면입니다."
      />
      {projects.length === 0 ? (
        <EmptyState
          title="프로젝트가 없습니다"
          description="프로젝트 목록이 비어 있습니다. 프로젝트 생성 기능은 MVP 범위에 포함하지 않습니다."
        />
      ) : (
        <section className={styles.grid} aria-label="프로젝트 목록">
          {projects.map((project) => {
            const projectTasks = tasks.filter((task) => task.projectId === project.id);
            const doneTaskCount = getDoneTaskCount(projectTasks);
            const completionRate = getCompletionRate(projectTasks);

            return (
              <Link
                className={styles.card}
                key={project.id}
                to={`/projects/${project.id}`}
              >
                <div className={styles.cardHeader}>
                  <span className={`${styles.status} ${styles[project.status]}`}>
                    {PROJECT_STATUS_LABELS[project.status]}
                  </span>
                  <span className={styles.period}>
                    {formatShortDate(project.startDate)} -{" "}
                    {formatShortDate(project.endDate)}
                  </span>
                </div>

                <div className={styles.body}>
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                </div>

                <div className={styles.metrics}>
                  <div>
                    <span className={styles.metricLabel}>완료율</span>
                    <strong>{completionRate}%</strong>
                  </div>
                  <div>
                    <span className={styles.metricLabel}>업무</span>
                    <strong>
                      {doneTaskCount}/{projectTasks.length}
                    </strong>
                  </div>
                </div>

                <div className={styles.progressTrack} aria-hidden="true">
                  <span
                    className={styles.progressBar}
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </section>
      )}
    </>
  );
}
