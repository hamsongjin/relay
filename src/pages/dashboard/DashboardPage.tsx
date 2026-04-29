import { Link } from "react-router-dom";
import { PageHeader } from "../../components/layout/PageHeader";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  return (
    <>
      <PageHeader
        title="대시보드"
        description="전체 프로젝트와 업무 현황을 확인하는 기본 진입 화면입니다."
      />
      <section className={styles.placeholder}>
        <p>대시보드 통계, 프로젝트별 완료율, 최근 업데이트 업무 목록이 이 화면에 배치됩니다.</p>
        <Link to="/projects">프로젝트 목록 보기</Link>
      </section>
    </>
  );
}
