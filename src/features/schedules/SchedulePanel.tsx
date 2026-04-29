import { useMemo, useState } from "react";
import { FeedbackMessage } from "../../components/states/FeedbackMessage";
import type { Schedule } from "../../types";
import { formatFullDate, getToday, parseDateOnly } from "../../utils/date";
import { ScheduleModal } from "./ScheduleModal";
import styles from "./SchedulePanel.module.css";

type ScheduleFormValues = {
  date: string;
  description: string;
  title: string;
};

type SchedulePanelProps = {
  onCreate: (values: ScheduleFormValues) => void;
  onDelete: (scheduleId: Schedule["id"]) => void;
  onUpdate: (scheduleId: Schedule["id"], values: ScheduleFormValues) => void;
  schedules: Schedule[];
};

export function SchedulePanel({
  onCreate,
  onDelete,
  onUpdate,
  schedules,
}: SchedulePanelProps) {
  const [feedback, setFeedback] = useState("");
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [selectedScheduleId, setSelectedScheduleId] = useState<Schedule["id"] | null>(
    null,
  );
  const today = getToday();
  const selectedSchedule = schedules.find(
    (schedule) => schedule.id === selectedScheduleId,
  );
  const sortedSchedules = useMemo(
    () =>
      [...schedules].sort(
        (first, second) =>
          parseDateOnly(first.date).getTime() - parseDateOnly(second.date).getTime(),
      ),
    [schedules],
  );

  function closeModal() {
    setModalMode(null);
    setSelectedScheduleId(null);
  }

  function runWithFeedback(action: () => void, successMessage: string) {
    try {
      action();
      setFeedback(successMessage);
      closeModal();
    } catch {
      setFeedback("일정을 저장하지 못했습니다. 입력값을 확인한 뒤 다시 시도해 주세요.");
    }
  }

  return (
    <section className={styles.panel} aria-labelledby="schedule-title">
      <div className={styles.header}>
        <div>
          <h2 id="schedule-title">일정</h2>
          <p>프로젝트에 연결된 주요 일정을 날짜순으로 확인합니다.</p>
        </div>
        <button
          className={styles.primaryButton}
          onClick={() => setModalMode("create")}
          type="button"
        >
          새 일정
        </button>
      </div>

      <FeedbackMessage message={feedback} />

      {sortedSchedules.length === 0 ? (
        <div className={styles.empty}>
          <strong>등록된 일정이 없습니다.</strong>
          <span>프로젝트 마일스톤이나 회의 일정을 추가하면 날짜순으로 표시됩니다.</span>
        </div>
      ) : (
        <ul className={styles.list}>
          {sortedSchedules.map((schedule) => {
            const isPast = parseDateOnly(schedule.date) < today;

            return (
              <li key={schedule.id}>
                <button
                  className={styles.scheduleButton}
                  onClick={() => {
                    setSelectedScheduleId(schedule.id);
                    setModalMode("edit");
                  }}
                  type="button"
                >
                  <div className={styles.scheduleMain}>
                    <span
                      className={`${styles.dateChip} ${
                        isPast ? styles.past : styles.upcoming
                      }`}
                    >
                      {isPast ? "지난 일정" : "오늘 이후"}
                    </span>
                    <strong>{schedule.title}</strong>
                    <p>{schedule.description}</p>
                  </div>
                  <time dateTime={schedule.date}>{formatFullDate(schedule.date)}</time>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {modalMode === "create" && (
        <ScheduleModal
          mode="create"
          onClose={closeModal}
          onSubmit={(values) =>
            runWithFeedback(() => onCreate(values), "일정이 생성되었습니다.")
          }
        />
      )}

      {modalMode === "edit" && selectedSchedule && (
        <ScheduleModal
          mode="edit"
          onClose={closeModal}
          onDelete={() =>
            runWithFeedback(
              () => onDelete(selectedSchedule.id),
              "일정이 삭제되었습니다.",
            )
          }
          onSubmit={(values) =>
            runWithFeedback(
              () => onUpdate(selectedSchedule.id, values),
              "일정이 수정되었습니다.",
            )
          }
          schedule={selectedSchedule}
        />
      )}
    </section>
  );
}
