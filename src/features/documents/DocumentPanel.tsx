import { useMemo, useState } from "react";
import { FeedbackMessage } from "../../components/states/FeedbackMessage";
import type { Document } from "../../types";
import { formatFullDate } from "../../utils/date";
import { DocumentModal } from "./DocumentModal";
import styles from "./DocumentPanel.module.css";

type DocumentFormValues = {
  content: string;
  title: string;
};

type DocumentPanelProps = {
  documents: Document[];
  onCreate: (values: DocumentFormValues) => void;
  onDelete: (documentId: Document["id"]) => void;
  onUpdate: (documentId: Document["id"], values: DocumentFormValues) => void;
};

export function DocumentPanel({
  documents,
  onCreate,
  onDelete,
  onUpdate,
}: DocumentPanelProps) {
  const [feedback, setFeedback] = useState("");
  const sortedDocuments = useMemo(
    () =>
      [...documents].sort(
        (first, second) =>
          new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime(),
      ),
    [documents],
  );
  const [selectedDocumentId, setSelectedDocumentId] = useState<Document["id"] | null>(
    sortedDocuments[0]?.id ?? null,
  );
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const selectedDocument =
    sortedDocuments.find((document) => document.id === selectedDocumentId) ??
    sortedDocuments[0];

  function closeModal() {
    setModalMode(null);
  }

  function runWithFeedback(action: () => void, successMessage: string) {
    try {
      action();
      setFeedback(successMessage);
      closeModal();
    } catch {
      setFeedback("문서를 저장하지 못했습니다. 입력값을 확인한 뒤 다시 시도해 주세요.");
    }
  }

  return (
    <section className={styles.panel} aria-labelledby="document-title">
      <div className={styles.header}>
        <div>
          <h2 id="document-title">문서</h2>
          <p>프로젝트에 필요한 텍스트 문서를 작성하고 관리합니다.</p>
        </div>
        <button
          className={styles.primaryButton}
          onClick={() => setModalMode("create")}
          type="button"
        >
          새 문서
        </button>
      </div>

      <FeedbackMessage message={feedback} />

      {sortedDocuments.length === 0 ? (
        <div className={styles.empty}>
          <strong>등록된 문서가 없습니다.</strong>
          <span>프로젝트 메모나 결정 사항을 추가하면 이곳에서 바로 확인할 수 있습니다.</span>
        </div>
      ) : (
        <div className={styles.documentGrid}>
          <ul className={styles.list} aria-label="문서 목록">
            {sortedDocuments.map((document) => (
              <li key={document.id}>
                <button
                  className={`${styles.listButton} ${
                    selectedDocument?.id === document.id ? styles.selected : ""
                  }`}
                  onClick={() => setSelectedDocumentId(document.id)}
                  type="button"
                >
                  <strong>{document.title}</strong>
                  <span>수정 {formatFullDate(document.updatedAt)}</span>
                </button>
              </li>
            ))}
          </ul>

          {selectedDocument && (
            <article className={styles.detail}>
              <div className={styles.detailHeader}>
                <div>
                  <h3>{selectedDocument.title}</h3>
                  <span>마지막 수정 {formatFullDate(selectedDocument.updatedAt)}</span>
                </div>
                <button
                  className={styles.secondaryButton}
                  onClick={() => setModalMode("edit")}
                  type="button"
                >
                  수정
                </button>
              </div>
              <p>{selectedDocument.content}</p>
            </article>
          )}
        </div>
      )}

      {modalMode === "create" && (
        <DocumentModal
          mode="create"
          onClose={closeModal}
          onSubmit={(values) =>
            runWithFeedback(() => onCreate(values), "문서가 생성되었습니다.")
          }
        />
      )}

      {modalMode === "edit" && selectedDocument && (
        <DocumentModal
          document={selectedDocument}
          mode="edit"
          onClose={closeModal}
          onDelete={() =>
            runWithFeedback(() => {
              onDelete(selectedDocument.id);
              setSelectedDocumentId(null);
            }, "문서가 삭제되었습니다.")
          }
          onSubmit={(values) =>
            runWithFeedback(
              () => onUpdate(selectedDocument.id, values),
              "문서가 수정되었습니다.",
            )
          }
        />
      )}
    </section>
  );
}
