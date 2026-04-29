import { PageHeader } from "../../components/layout/PageHeader";
import styles from "./MemberListPage.module.css";

export function MemberListPage() {
  return (
    <>
      <PageHeader
        title="팀원"
        description="팀원 이름, 역할, 담당 중인 업무 수, 완료한 업무 수를 단순 조회하는 화면입니다."
      />
      <section className={styles.placeholder}>
        팀원별 업무 현황 목록이 이 화면에 배치됩니다.
      </section>
    </>
  );
}
