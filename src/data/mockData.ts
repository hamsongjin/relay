import type { Document, Member, Project, Schedule, Task } from "../types";

export const mockMembers = [
  {
    id: "member-1",
    name: "김하늘",
    role: "프로덕트 매니저",
    avatarColor: "#2563eb",
  },
  {
    id: "member-2",
    name: "이서준",
    role: "프론트엔드 개발자",
    avatarColor: "#059669",
  },
  {
    id: "member-3",
    name: "박민지",
    role: "UI 디자이너",
    avatarColor: "#d97706",
  },
  {
    id: "member-4",
    name: "최도윤",
    role: "QA 엔지니어",
    avatarColor: "#7c3aed",
  },
] satisfies Member[];

export const mockProjects = [
  {
    id: "project-1",
    name: "웹 리뉴얼",
    description: "서비스 소개와 핵심 프로젝트 흐름을 정리하는 웹 화면 개선 작업",
    status: "in-progress",
    startDate: "2026-04-01",
    endDate: "2026-05-10",
    createdAt: "2026-03-25T09:00:00.000Z",
  },
  {
    id: "project-2",
    name: "온보딩 개선",
    description: "신규 사용자 진입 후 첫 업무 등록까지의 흐름을 단순화하는 작업",
    status: "planned",
    startDate: "2026-05-01",
    endDate: "2026-05-31",
    createdAt: "2026-04-12T09:00:00.000Z",
  },
  {
    id: "project-3",
    name: "운영 대시보드 정리",
    description: "팀 내부 프로젝트와 업무 현황을 한 화면에서 확인하기 위한 대시보드 정리",
    status: "on-hold",
    startDate: "2026-03-10",
    endDate: "2026-04-30",
    createdAt: "2026-03-01T09:00:00.000Z",
  },
] satisfies Project[];

export const mockTasks = [
  {
    id: "task-1",
    projectId: "project-1",
    title: "프로젝트 목록 화면 정보 구조 정리",
    description: "프로젝트명, 기간, 상태, 완료율, 업무 수 요약의 표시 순서를 정리한다.",
    assigneeId: "member-1",
    status: "done",
    priority: "high",
    dueDate: "2026-04-18",
    createdAt: "2026-04-02T09:00:00.000Z",
    updatedAt: "2026-04-18T10:20:00.000Z",
  },
  {
    id: "task-2",
    projectId: "project-1",
    title: "칸반 보드 컬럼 레이아웃 초안",
    description: "할 일, 진행 중, 검토, 완료 컬럼의 기본 카드 밀도와 반응형 흐름을 잡는다.",
    assigneeId: "member-2",
    status: "in-progress",
    priority: "urgent",
    dueDate: "2026-04-28",
    createdAt: "2026-04-08T09:00:00.000Z",
    updatedAt: "2026-04-25T13:00:00.000Z",
  },
  {
    id: "task-3",
    projectId: "project-1",
    title: "업무 상세 모달 필드 검토",
    description: "업무 제목, 설명, 담당자, 상태, 우선순위, 마감일 입력 구성을 확인한다.",
    assigneeId: "member-3",
    status: "review",
    priority: "medium",
    dueDate: "2026-05-01",
    createdAt: "2026-04-15T09:00:00.000Z",
    updatedAt: "2026-04-27T09:30:00.000Z",
  },
  {
    id: "task-4",
    projectId: "project-2",
    title: "온보딩 화면의 기본 업무 예시 정의",
    description: "신규 사용자가 프로젝트와 업무의 관계를 바로 이해할 수 있는 예시를 정한다.",
    assigneeId: "member-1",
    status: "todo",
    priority: "medium",
    dueDate: "2026-05-04",
    createdAt: "2026-04-20T09:00:00.000Z",
    updatedAt: "2026-04-20T09:00:00.000Z",
  },
  {
    id: "task-5",
    projectId: "project-2",
    title: "팀원별 담당 업무 수 표시 기준 정리",
    description: "담당 중인 업무 수와 완료 업무 수를 어떤 기준으로 계산할지 샘플 데이터로 검증한다.",
    assigneeId: "member-4",
    status: "todo",
    priority: "low",
    dueDate: "2026-05-06",
    createdAt: "2026-04-22T09:00:00.000Z",
    updatedAt: "2026-04-22T09:00:00.000Z",
  },
  {
    id: "task-6",
    projectId: "project-3",
    title: "마감일이 지난 업무 표시 샘플",
    description: "완료되지 않았고 마감일이 현재 날짜보다 이전인 업무를 확인하기 위한 샘플이다.",
    assigneeId: "member-2",
    status: "in-progress",
    priority: "high",
    dueDate: "2026-04-20",
    createdAt: "2026-03-20T09:00:00.000Z",
    updatedAt: "2026-04-21T11:00:00.000Z",
  },
] satisfies Task[];

export const mockSchedules = [
  {
    id: "schedule-1",
    projectId: "project-1",
    title: "웹 리뉴얼 중간 점검",
    date: "2026-04-25",
    description: "프로젝트 목록과 상세 화면의 구현 상태를 확인한다.",
  },
  {
    id: "schedule-2",
    projectId: "project-2",
    title: "온보딩 개선 킥오프",
    date: "2026-05-02",
    description: "온보딩 개선 범위와 업무 우선순위를 정리한다.",
  },
  {
    id: "schedule-3",
    projectId: "project-1",
    title: "업무 모달 사용성 확인",
    date: "2026-05-03",
    description: "업무 생성과 수정 흐름이 끊기지 않는지 점검한다.",
  },
] satisfies Schedule[];

export const mockDocuments = [
  {
    id: "document-1",
    projectId: "project-1",
    title: "웹 리뉴얼 업무 정리",
    content:
      "웹 리뉴얼 프로젝트는 프로젝트 목록, 상세 대시보드, 업무 칸반 보드 흐름을 우선 구현한다.\n\n프로젝트 생성과 권한 관리는 MVP 범위에서 제외한다.",
    createdAt: "2026-04-20T10:00:00.000Z",
    updatedAt: "2026-04-24T10:00:00.000Z",
  },
  {
    id: "document-2",
    projectId: "project-2",
    title: "온보딩 개선 체크리스트",
    content:
      "신규 사용자가 프로젝트와 업무 관계를 빠르게 이해할 수 있도록 샘플 업무와 팀원 정보를 정리한다.",
    createdAt: "2026-04-22T10:00:00.000Z",
    updatedAt: "2026-04-23T10:00:00.000Z",
  },
] satisfies Document[];
