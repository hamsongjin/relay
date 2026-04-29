# Mini PMS

소규모 팀의 프로젝트와 업무 흐름을 한 화면에서 관리하는 프론트엔드 중심의 미니 프로젝트 관리 시스템입니다.

프로젝트 목록에서 mock 프로젝트를 선택하고, 프로젝트 상세 화면에서 업무, 일정, 문서를 관리하는 구조로 구현했습니다. 백엔드, 인증, 권한 관리, 프로젝트 생성 기능은 MVP 범위에서 제외했습니다.

## 개발 목적

이 프로젝트는 실제 회사 PMS의 핵심 흐름을 축소해 포트폴리오로 보여주기 위해 만들었습니다.

중점은 많은 기능을 넣는 것이 아니라, 다음 흐름을 React와 TypeScript로 명확하게 구현하는 것입니다.

- 프로젝트별 업무 현황 확인
- 업무 생성, 수정, 삭제
- 업무 상태 변경
- 칸반 보드 기반 진행 상태 파악
- 마감일 기준의 업무 강조
- 일정과 문서의 기본 CRUD
- 작은 규모의 전역 상태 관리 구조 설계

## 핵심 기능

### 프로젝트 목록

- mock 프로젝트 목록 표시
- 프로젝트 상태, 기간, 완료율, 업무 수 요약 표시
- 프로젝트 카드 선택 시 상세 화면으로 이동
- 프로젝트 생성, 수정, 삭제는 제공하지 않음

### 프로젝트 상세

- 프로젝트 기본 정보와 완료율 표시
- 진행 중 업무, 완료 업무, 마감일이 지난 업무, 마감 임박 업무 요약
- 최근 업데이트 업무 목록
- 팀원별 담당 업무 요약

### 업무 관리

- 업무 생성, 수정, 삭제
- 업무 제목, 설명, 담당자, 상태, 마감일 입력
- 업무 상태: `할 일`, `진행 중`, `검토`, `완료`
- 업무 생성 및 수정은 `TaskModal`에서 처리
- 마감일이 지난 업무와 마감 임박 업무를 카드와 목록에서 시각적으로 강조

### 칸반 보드

- 업무 상태별 컬럼 표시
- 업무 카드를 클릭해 수정 모달 열기
- 드래그 앤 드롭으로 업무 상태와 위치 변경
- 빈 컬럼에는 안내 문구 표시

### 일정 관리

- 프로젝트 상세 화면에서 일정 목록 표시
- 일정 생성, 수정, 삭제
- 지난 일정과 예정 일정을 구분해 표시

### 문서 관리

- 프로젝트 상세 화면에서 문서 목록과 선택 문서 내용 표시
- 문서 생성, 수정, 삭제
- 최근 수정일 기준 정렬

### 상태 UI와 피드백

- 빈 상태 UI
- 로딩 상태 UI
- 에러 상태 UI
- 생성, 수정, 삭제 후 성공/실패 피드백 메시지

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| 프레임워크 | React |
| 언어 | TypeScript |
| 빌드 도구 | Vite |
| 라우팅 | React Router |
| 전역 상태 | Zustand |
| 드래그 앤 드롭 | dnd-kit |
| 스타일 | CSS Modules |
| 데이터 | mock data |

## 주요 화면 흐름

```text
/dashboard
  대시보드 진입 화면
  현재는 프로젝트 목록으로 이동하는 기본 안내 화면

/projects
  mock 프로젝트 목록 확인
  프로젝트 카드 선택

/projects/:projectId
  프로젝트 상세 확인
  업무 칸반 보드 확인
  업무 생성 / 수정 / 삭제
  업무 드래그 앤 드롭 상태 변경
  일정 생성 / 수정 / 삭제
  문서 생성 / 수정 / 삭제

/members
  팀원 화면
  현재는 팀원별 현황 영역을 위한 기본 화면
```

## 폴더 구조

```text
src/
  app/
    App.tsx
    router.tsx
    layout/
      AppLayout.tsx
      Navigation.tsx

  pages/
    dashboard/
    projects/
    project-detail/
    members/

  features/
    tasks/
      KanbanBoard.tsx
      KanbanColumn.tsx
      TaskCard.tsx
      TaskModal.tsx
      types.ts
    schedules/
      SchedulePanel.tsx
      ScheduleModal.tsx
    documents/
      DocumentPanel.tsx
      DocumentModal.tsx

  components/
    layout/
      PageHeader.tsx
    states/
      EmptyState.tsx
      ErrorState.tsx
      LoadingState.tsx
      FeedbackMessage.tsx

  store/
    useAppStore.ts

  types/
    domain.ts

  data/
    mockData.ts

  utils/
    date.ts
    tasks.ts

  styles/
    global.css
```

## 상태관리 구조

전역 상태는 Zustand의 단일 store에서 관리합니다.

관리하는 데이터:

- `projects`
- `tasks`
- `schedules`
- `documents`
- `members`

제공하는 주요 액션:

- `createTask`
- `updateTask`
- `deleteTask`
- `moveTask`
- `createSchedule`
- `updateSchedule`
- `deleteSchedule`
- `createDocument`
- `updateDocument`
- `deleteDocument`

프로젝트와 팀원은 mock 데이터를 조회하는 구조입니다. 프로젝트 생성, 수정, 삭제 액션은 만들지 않았습니다.

완료율, 마감일이 지난 업무, 마감 임박 업무, 최근 업데이트 업무, 팀원별 업무 수 같은 값은 store에 저장하지 않고 `utils/tasks.ts`에서 계산합니다.

## 드래그 앤 드롭 구현

칸반 보드는 `dnd-kit`을 사용해 구현했습니다.

역할 분리는 다음과 같습니다.

- `KanbanBoard`
  - DnD 컨텍스트 관리
  - 상태별 업무 그룹핑
  - 드래그 종료 시 이동할 상태와 위치 계산
  - `moveTask` store 액션 호출

- `KanbanColumn`
  - 상태 컬럼 렌더링
  - 빈 컬럼 안내 문구 표시
  - 업무 카드 목록 렌더링

- `TaskCard`
  - 개별 업무 카드 표시
  - `useSortable` 적용
  - 담당자, 상태, 마감일 정보 표시
  - 마감 지남 / 마감 임박 시각 강조

드래그가 끝나면 `moveTask(taskId, status, targetIndex)`를 호출합니다. store에서는 기존 업무 배열에서 해당 업무를 제거한 뒤, 목표 상태 컬럼의 위치에 다시 삽입합니다.

## UX 개선 포인트

- 업무, 일정, 문서 생성 버튼을 각 영역의 흐름에 맞는 위치에 배치
- 생성, 수정, 삭제 후 성공/실패 피드백 표시
- 빈 업무 컬럼, 빈 일정, 빈 문서 상태에 사용자가 다음 행동을 알 수 있는 문구 추가
- 존재하지 않는 프로젝트 접근 시 에러 상태 표시
- 프로젝트 상세 로딩 상태 UI 컴포넌트 준비
- 마감일이 지난 업무와 마감 임박 업무를 색상과 문구로 구분
- 칸반 보드의 4개 상태를 도메인 상수(`TASK_STATUSES`) 기준으로 일관되게 렌더링

## 트러블슈팅 / 고민한 점

### 1. 문서 기준과 실제 구현 범위 맞추기

PRD 기준으로 프로젝트 생성은 MVP 범위가 아닙니다. 따라서 프로젝트 목록 화면은 mock 프로젝트를 선택하는 구조로 유지했고, 프로젝트 생성 관련 store 액션이나 UI는 추가하지 않았습니다.

### 2. 파생 데이터를 어디에 둘지

완료율, 마감 상태, 최근 업데이트 업무 같은 값은 저장 데이터가 아니라 계산 결과입니다. store에 저장하면 원본 업무 데이터와 불일치할 가능성이 있어 `utils/tasks.ts`로 분리했습니다.

### 3. 칸반 보드 책임 분리

초기에는 보드, 컬럼, 카드 사이에 담당자 Map과 업무 배열이 그대로 전달될 수 있었습니다. 리팩토링 후에는 `KanbanBoard`가 표시용 `TaskCardItem`을 만들고, `KanbanColumn`은 렌더링만 담당하도록 분리했습니다.

### 4. 드래그 앤 드롭과 기존 모달 수정 흐름의 공존

문서상 기본 상태 변경 방식은 업무 상세 모달에서 상태를 선택하는 방식입니다. 현재 구현은 모달 수정 흐름을 유지하면서, 칸반 보드에서는 드래그 앤 드롭으로도 상태 변경이 가능하도록 구성했습니다.

### 5. 공통 UI를 어디까지 분리할지

버튼과 카드까지 모두 공통 컴포넌트화하면 오히려 구조가 커질 수 있어, 현재 단계에서는 반복이 명확한 상태 UI(`EmptyState`, `LoadingState`, `ErrorState`, `FeedbackMessage`)만 공통화했습니다.

## 실행 방법

```bash
npm install
npm run dev
```

빌드 확인:

```bash
npm run build
```

개발 서버 실행 후 브라우저에서 Vite가 출력하는 로컬 주소로 접속하면 됩니다.
# relay
