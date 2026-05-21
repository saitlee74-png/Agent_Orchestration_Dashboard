# 멀티 에이전트 오케스트레이션 관리 대시보드

## TL;DR

> **Quick Summary**: HTML/CSS/JS 바닐라로 멀티 에이전트 오케스트레이션 관리 대시보드를 구현한다. 에이전트 카드, 작업 상태 목록, 로그/메모 패널, 모델 사용 전략 체크리스트 4개 영역으로 구성한다.
>
> **Deliverables**:
> - `index.html` — 전체 대시보드 (단일 파일)
> - `style.css` — 레이아웃 및 컴포넌트 스타일
> - `app.js` — 상태 관리, 렌더링, 인터랙션 로직
>
> **Estimated Effort**: Medium (총 2~3시간)
> **Parallel Execution**: YES — Wave 1 (데이터+골격+CSS) 병렬 가능
> **Critical Path**: T1 → T4, T5, T6, T7 → T8 → T9 → T10

---

## Context

### Original Request
HTML, CSS, JS 스택으로 멀티 에이전트 오케스트레이션 관리 대시보드를 만든다.
- 에이전트 카드 (정보, 상태)
- 작업 상태 목록 (요약, 상태, 담당 에이전트)
- 로그/메모 패널 (실행 로그, 수동 메모)
- 모델 사용 전략 체크리스트

### Interview Summary
**Key Discussions**:
- 스택: 바닐라 HTML/CSS/JS (프레임워크 없음), CDN 허용
- 파일 분리: index.html + style.css + app.js (3파일)
- 백엔드 없음: 모든 상태는 localStorage + 인메모리
- 소형 모델도 실행 가능하도록 태스크당 단일 파일/함수 단위 제한

**Research Findings**:
- 기존 저장소에 `AGENTS.md`, `agent-team.md`, `project-agent.md` 존재 → 에이전트 데이터 모델 참고
- 9개 에이전트 역할 정의됨: 오케스트레이터, PM, UI/UX, 프론트엔드, 백엔드, 리뷰/검수, QA, DevOps/관측성, 감사/추적
- 기존 `calculator.html`이 참고 코드 패턴으로 존재

### Metis Review
**Identified Gaps** (addressed):
- **빈 상태 처리**: 에이전트/작업이 0개일 때 빈 메시지 표시 추가
- **긴 텍스트 처리**: 작업 요약/로그가 매우 길 때 말줄임 처리 지정
- **상태 전환 규칙**: 카드 클릭 시 `idle→running→done→idle` 순환 명시
- **로그 용량 제한**: localStorage 오버플로 방지를 위해 최대 200개 로그 제한
- **태스크 6 세분화**: 로그 렌더링과 메모 폼이 각각 독립적이므로 분리 권고
- **체크리스트 기본 데이터**: 실제 모델 사용 시나리오 기반 샘플 데이터 필요

---

## Work Objectives

### Core Objective
에이전트 관리자/오케스트레이터가 브라우저 하나로 에이전트 상태 확인, 작업 배정 현황 파악, 실행 로그 검토, 모델 선택 기준 확인을 할 수 있는 관리 대시보드를 구현한다.

### Concrete Deliverables
- `index.html` — 마크업 골격
- `style.css` — 전체 스타일
- `app.js` — 상태·렌더링·인터랙션

### Definition of Done
- [ ] 브라우저에서 `index.html` 열기만 하면 동작
- [ ] 4개 영역 모두 렌더링됨
- [ ] 에이전트 카드 클릭 시 상태 순환됨
- [ ] 메모 추가 시 로그 패널에 즉시 표시됨
- [ ] 체크박스 클릭 시 상태 반영됨
- [ ] 새로고침 후에도 체크/메모 상태 유지됨

### Must Have
- 에이전트 카드 (이름, 역할, 상태 배지, 마지막 실행 시각)
- 작업 목록 (ID, 요약, 상태, 담당 에이전트, 생성 시각)
- 로그 패널 + 메모 추가 폼
- 모델 사용 전략 체크리스트
- 상태 변경 인터랙션 (클릭/선택)
- localStorage 저장/복원

### Must NOT Have (Guardrails)
- 백엔드 API 연동 — 로컬 데이터만 사용
- WebSocket / SSE — 타이머 기반 시뮬레이션만 허용
- 인증/권한 — 없음
- 다중 페이지/SPA 라우팅 — 단일 페이지
- React/Vue/Angular — 바닐라 JS만
- 드래그앤드롭 워크플로우 편집기 — 범위 초과
- AI 슬롭 패턴: 과도한 추상화, 불필요한 class 계층, 빈 에러 캐치

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — 모든 검증은 에이전트가 직접 실행합니다.

### Test Decision
- **Infrastructure exists**: NO
- **Automated tests**: None (바닐라 JS, 테스트 프레임워크 미설정)
- **Agent-Executed QA**: 모든 태스크에 QA 시나리오 포함

### QA Policy
- **Frontend/UI**: Playwright — 브라우저 열기, DOM 확인, 클릭, 스크린샷
- **Static HTML**: `start index.html` 또는 `python -m http.server` 후 Playwright

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (즉시 시작 가능 — 병렬):
├── Task 1: 데이터 샘플 & 상태 구조 (app.js)          [15분, quick]
├── Task 2: HTML 골격 (index.html)                    [15분, quick]
└── Task 3: CSS 레이아웃 & 공통 스타일 (style.css)    [20분, quick]

Wave 2 (Task 1 완료 후 — 병렬):
├── Task 4: 에이전트 카드 렌더링 함수                  [15분, quick]
├── Task 5: 작업 목록 테이블 렌더링 함수               [20분, quick]
├── Task 6: 로그 패널 렌더링 함수                      [15분, quick]
├── Task 7: 메모 입력 폼 & 추가 로직                   [15분, quick]
└── Task 8: 체크리스트 렌더링 함수                     [15분, quick]

Wave 3 (Wave 2 완료 후 — 순차):
├── Task 9:  상태 변경 인터랙션 (카드/작업 클릭)       [20분, quick]
├── Task 10: 필터 드롭다운 (작업 상태별)               [15분, quick]
└── Task 11: localStorage 저장/복원                   [20분, quick]

Wave FINAL (전체 완료 후 — 병렬 리뷰):
├── F1: 플랜 준수 감사 (oracle)
├── F2: 코드 품질 리뷰 (unspecified-high)
└── F3: 실제 QA 시나리오 실행 (unspecified-high + playwright)
```

**Critical Path**: T1 → T4 → T9 → T11
**Total Estimate**: ~2.5시간
**Max Parallel**: 5 (Wave 2)

---

## TODOs

- [ ] 1. 데이터 샘플 & 상태 구조 (app.js)

  **What to do**:
  - `app.js` 파일 생성
  - `agents` 배열: 9개 에이전트 (AGENTS.md의 역할 기반) — id, name, role, status, lastRunAt
  - `tasks` 배열: 5~7개 샘플 작업 — id, summary, status, assignedAgentId, createdAt
  - `logs` 배열: 10개 샘플 로그 — id, type("system"/"agent"/"memo"), agentId, message, level, createdAt
  - `checklistItems` 배열: 6~8개 항목 — id, model("claude"/"gpt-4o"/"gemini"), title, description, checked, tags
  - 전역 `state` 객체에 위 4개 배열을 담고, `activeFilter = "all"` 필드 추가
  - `STATUS` 상수 객체: `AGENT_STATUS`, `TASK_STATUS` 열거
  - 로그 최대 200개 제한 함수 `trimLogs()` 작성

  **Must NOT do**:
  - fetch/XMLHttpRequest 사용 금지
  - 클래스 계층 3단계 이상 추상화 금지

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (Task 2, Task 3과 동시)
  - **Blocks**: Task 4, 5, 6, 7, 8 (렌더링 함수 모두)
  - **Blocked By**: None

  **References**:
  - `agent-team.md:1-94` — 에이전트 이름, 역할, 역할 설명 소스
  - `AGENTS.md:16-25` — 에이전트 목록 및 역할 요약

  **Acceptance Criteria**:
  - [ ] `app.js`에 `agents`, `tasks`, `logs`, `checklistItems`, `state` 정의됨
  - [ ] 브라우저 콘솔에서 `state.agents.length` → 9 출력
  - [ ] `trimLogs()` 호출 시 200개 초과 항목이 제거됨

  ```
  Scenario: 데이터 구조 콘솔 확인
    Tool: Bash (node 또는 브라우저 개발자 도구)
    Steps:
      1. index.html을 브라우저에서 열기
      2. F12 개발자 도구 콘솔 열기
      3. `state.agents.length` 입력
    Expected Result: 9 (또는 설정한 에이전트 수)
    Evidence: .omo/evidence/task-1-data-check.png
  ```

  **Commit**: YES
  - Message: `feat(data): add sample state structure for agents, tasks, logs, checklist`
  - Files: `app.js`

---

- [ ] 2. HTML 골격 배치 (index.html)

  **What to do**:
  - `index.html` 생성, DOCTYPE/head 설정
  - `<link rel="stylesheet" href="style.css">` 포함
  - `<script src="app.js" defer>` + `<script src="render.js" defer>` 포함 (또는 app.js 단일)
  - `<header>`: 제목 "Agent Orchestration Dashboard" + 통계 배지 영역 (`#stats`)
  - `<main class="grid-layout">`:
    - `<section id="agents-panel">` 에이전트 카드 영역
    - `<section id="tasks-panel">` 작업 목록 영역
    - `<section id="logs-panel">` 로그/메모 영역
  - `<footer>`:
    - `<section id="checklist-panel">` 체크리스트 영역
  - 각 section에 `<h2>` 제목, `<div class="panel-content">` 내용 컨테이너 포함
  - 빈 상태 메시지: 각 패널에 `.empty-state` div (기본 hidden)

  **Must NOT do**:
  - 인라인 스타일 금지 (style 속성)
  - `<table>` 이외 데이터 목록에 table 남용 금지

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 3 (CSS 셀렉터 확정 후 스타일 작성)
  - **Blocked By**: None

  **References**:
  - `calculator.html` — 기존 단일 HTML 파일 패턴 참고

  **Acceptance Criteria**:
  - [ ] `index.html` 브라우저에서 열었을 때 4개 영역 title이 보임
  - [ ] HTML 유효성 오류 없음 (W3C 기준)

  ```
  Scenario: 4개 패널 존재 확인
    Tool: Playwright
    Steps:
      1. index.html 열기
      2. CSS selector "#agents-panel" 존재 확인
      3. CSS selector "#tasks-panel" 존재 확인
      4. CSS selector "#logs-panel" 존재 확인
      5. CSS selector "#checklist-panel" 존재 확인
    Expected Result: 4개 모두 DOM에 존재
    Evidence: .omo/evidence/task-2-html-panels.png
  ```

  **Commit**: YES (Task 1과 함께)
  - Message: `feat(html): add dashboard skeleton with 4 panel sections`
  - Files: `index.html`

---

- [ ] 3. CSS 레이아웃 & 공통 스타일 (style.css)

  **What to do**:
  - `style.css` 생성
  - CSS 변수 정의: `--color-idle`, `--color-running`, `--color-error`, `--color-done`, `--color-pending`, `--color-failed`
  - 전체 레이아웃: `body` → flexbox column
  - `header`: 가로 배치 (제목 + 배지 영역)
  - `.grid-layout`: CSS Grid, 3열 (`30% 45% 25%`), gap 16px
  - `footer`의 `#checklist-panel`: 전체 폭 사용
  - 패널 공통: `.panel` 클래스 — 흰 배경, 둥근 테두리, padding, 그림자
  - 배지 공통: `.badge` 클래스 — 작은 둥근 텍스트 칩
  - 상태별 색상 클래스: `.status-idle`, `.status-running`, `.status-error`, `.status-done`, `.status-pending`, `.status-failed`, `.status-in-progress`
  - 반응형: `@media (max-width: 768px)` → 1열
  - 로그 패널: 스크롤 가능한 고정 높이
  - 말줄임: `.text-ellipsis` 클래스 (overflow hidden, white-space nowrap)

  **Must NOT do**:
  - `!important` 남용 금지
  - px 폰트 사이즈 고정 금지 (rem 사용)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: [`frontend-ui-ux`]

  **Parallelization**:
  - **Can Run In Parallel**: YES (Task 2와 동시, HTML id/class명 먼저 협의)
  - **Parallel Group**: Wave 1
  - **Blocks**: 시각적 품질 — 별도 블록 없음
  - **Blocked By**: None (HTML 골격 id 목록이 확정되면 시작)

  **Acceptance Criteria**:
  - [ ] 3열 레이아웃이 데스크탑(1280px)에서 정상 보임
  - [ ] 모바일(375px)에서 1열로 쌓임
  - [ ] 상태 배지 색상 6종이 시각적으로 구분됨

  ```
  Scenario: 반응형 레이아웃 확인
    Tool: Playwright
    Steps:
      1. index.html 열기 (뷰포트 1280x800)
      2. ".grid-layout" 자식 요소 3개 가로 배치 스크린샷
      3. 뷰포트 375x812로 변경
      4. 동일 영역 세로 배치 스크린샷
    Expected Result: 각각 가로/세로 배치 확인
    Evidence: .omo/evidence/task-3-layout-desktop.png, task-3-layout-mobile.png
  ```

  **Commit**: YES
  - Message: `feat(style): add grid layout, status badge colors, responsive breakpoints`
  - Files: `style.css`

---

- [ ] 4. 에이전트 카드 렌더링 함수

  **What to do**:
  - `app.js`에 `renderAgents()` 함수 추가
  - `state.agents`를 순회하여 카드 HTML 생성
  - 카드 구조: `.agent-card` > `.badge.status-{status}` + `.agent-name` + `.agent-role` + `.agent-time`
  - `lastRunAt`을 `toLocaleString('ko-KR')` 포맷으로 표시
  - 에이전트 없을 때: `.empty-state` 표시
  - `document.getElementById('agents-panel').querySelector('.panel-content')`에 innerHTML 삽입
  - 헤더 통계 배지 업데이트: running 수, error 수 표시하는 `updateStats()` 호출

  **Must NOT do**:
  - 전역 변수 무분별 추가 금지
  - DOM 직접 조작을 함수 밖에서 하지 않기

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (Task 5, 6, 7, 8과 동시)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 9 (인터랙션)
  - **Blocked By**: Task 1 (state.agents 필요)

  **Acceptance Criteria**:
  - [ ] 9개 에이전트 카드가 화면에 렌더링됨
  - [ ] 각 카드에 이름, 역할, 상태 배지, 시각 표시
  - [ ] 상태별 배지 색상이 다름

  ```
  Scenario: 카드 렌더링 확인
    Tool: Playwright
    Steps:
      1. index.html 열기
      2. ".agent-card" 요소 개수 확인
      3. 첫 번째 카드의 ".agent-name" 텍스트 읽기
    Expected Result: 카드 개수 = state.agents.length, 이름 텍스트 존재
    Evidence: .omo/evidence/task-4-agent-cards.png

  Scenario: 에이전트 없을 때 빈 상태
    Tool: Playwright
    Steps:
      1. state.agents = [] 후 renderAgents() 호출
      2. ".empty-state" 요소 가시성 확인
    Expected Result: 빈 상태 메시지 표시됨
    Evidence: .omo/evidence/task-4-empty-state.png
  ```

  **Commit**: NO (Task 5, 6, 7, 8과 묶어서 커밋)

---

- [ ] 5. 작업 목록 테이블 렌더링 함수

  **What to do**:
  - `renderTasks(filter = "all")` 함수 추가
  - 상태 필터에 따라 `state.tasks` 배열 필터링
  - `<table>` 구조: `작업ID | 요약 | 상태 | 담당 에이전트 | 생성 시각`
  - 요약 텍스트: `.text-ellipsis` 클래스로 말줄임
  - 담당 에이전트: `agentId`를 `state.agents.find()`로 이름으로 변환
  - 작업 없을 때: `.empty-state` 표시
  - `document.getElementById('tasks-panel').querySelector('.panel-content')`에 삽입

  **Must NOT do**:
  - innerHTML XSS 위험 — `textContent` 사용 권장, 필요시 escape 함수 사용

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 9, Task 10
  - **Blocked By**: Task 1

  **Acceptance Criteria**:
  - [ ] 작업 목록 테이블이 렌더링됨
  - [ ] 담당 에이전트 열에 이름이 표시됨 (ID 아님)
  - [ ] 50자 초과 요약은 말줄임 처리됨

  ```
  Scenario: 작업 테이블 렌더링
    Tool: Playwright
    Steps:
      1. index.html 열기
      2. "#tasks-panel table" 존재 확인
      3. "tbody tr" 행 개수 = state.tasks.length 확인
    Expected Result: 행 개수 일치
    Evidence: .omo/evidence/task-5-tasks-table.png
  ```

  **Commit**: NO (Wave 2 완료 후 묶음 커밋)

---

- [ ] 6. 로그 패널 렌더링 함수

  **What to do**:
  - `renderLogs()` 함수 추가
  - `state.logs`를 최신순 (`createdAt` 내림차순) 으로 정렬
  - 각 로그 항목: `.log-entry.log-{type}.log-{level}` 구조
    - 시각, 에이전트명 (있을 때), 메시지 표시
  - 로그 타입별 아이콘: system(⚙), agent(🤖), memo(📝)
  - 로그 레벨별 색상: info(기본), warn(노란), error(빨간)
  - `#logs-panel .log-stream`에 삽입
  - 렌더링 후 자동 최하단 스크롤: `scrollTop = scrollHeight`

  **Must NOT do**:
  - 로그 항목 DOM에 이벤트 리스너 개별 추가 금지 (이벤트 위임 사용)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 7 (메모 추가 후 재렌더링)
  - **Blocked By**: Task 1

  **Acceptance Criteria**:
  - [ ] 로그 항목이 최신순으로 렌더링됨
  - [ ] 타입별 아이콘이 표시됨
  - [ ] error 레벨 로그가 빨간색으로 구분됨

  ```
  Scenario: 로그 렌더링
    Tool: Playwright
    Steps:
      1. index.html 열기
      2. "#logs-panel .log-entry" 개수 = state.logs.length 확인
      3. 첫 번째 항목이 가장 최신 시각인지 확인
    Expected Result: 최신 로그가 상단 표시
    Evidence: .omo/evidence/task-6-logs.png
  ```

  **Commit**: NO (Wave 2 묶음 커밋)

---

- [ ] 7. 메모 입력 폼 & 추가 로직

  **What to do**:
  - `#logs-panel` 하단에 메모 입력 폼 추가 (HTML Task 2에 없으면 여기서 추가)
  - 폼: `<textarea id="memo-input" placeholder="메모를 입력하세요...">` + `<button id="memo-submit">추가</button>`
  - `addMemo()` 함수:
    1. 입력값 trim, 빈 값이면 return
    2. 새 `logEntry` 생성 (`type: "memo"`, `level: "info"`)
    3. `state.logs.unshift(newLog)` 추가 후 `trimLogs()` 호출
    4. `renderLogs()` 재호출
    5. textarea 초기화
  - Enter 키 (Ctrl+Enter) 로 제출 가능하게 keydown 이벤트 추가

  **Must NOT do**:
  - 메모 내용에 HTML 태그 삽입 금지 (escape 처리)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 11 (localStorage 저장 대상)
  - **Blocked By**: Task 6 (renderLogs 함수 필요)

  **Acceptance Criteria**:
  - [ ] 텍스트 입력 후 "추가" 버튼 클릭 시 로그 목록에 📝 아이콘으로 추가됨
  - [ ] 빈 입력값 제출 시 아무 것도 추가되지 않음
  - [ ] Ctrl+Enter 단축키로 제출됨

  ```
  Scenario: 메모 추가
    Tool: Playwright
    Steps:
      1. "#memo-input" textarea에 "테스트 메모입니다" 입력
      2. "#memo-submit" 버튼 클릭
      3. ".log-entry.log-memo" 요소 중 "테스트 메모입니다" 텍스트 확인
    Expected Result: 메모가 로그 목록 상단에 추가됨
    Failure Indicators: 텍스트가 없거나 위치가 하단
    Evidence: .omo/evidence/task-7-memo-add.png

  Scenario: 빈 메모 방지
    Tool: Playwright
    Steps:
      1. "#memo-input"를 비워둠
      2. "#memo-submit" 클릭
      3. ".log-entry" 개수 변화 없음 확인
    Expected Result: 개수 변화 없음
    Evidence: .omo/evidence/task-7-memo-empty.png
  ```

  **Commit**: NO (Wave 2 묶음 커밋)

---

- [ ] 8. 체크리스트 렌더링 함수

  **What to do**:
  - `renderChecklist()` 함수 추가
  - `state.checklistItems` 순회하여 체크박스 목록 생성
  - 각 항목: `<label>` > `<input type="checkbox">` + 모델명 배지 + 제목 + 설명 + 태그 칩
  - 체크 상태 토글: `change` 이벤트 → `state.checklistItems` 업데이트 → `saveState()` 호출
  - 모델별 배지 색상: claude(보라), gpt-4o(초록), gemini(파란), 기타(회색)
  - `#checklist-panel .panel-content`에 삽입

  **Must NOT do**:
  - 체크 상태 변경 시 전체 재렌더링 금지 — 해당 item만 상태 업데이트

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 11
  - **Blocked By**: Task 1

  **Acceptance Criteria**:
  - [ ] 체크리스트 항목이 렌더링됨
  - [ ] 체크박스 클릭 시 `state.checklistItems[i].checked`가 토글됨
  - [ ] 모델별 배지 색상이 다름

  ```
  Scenario: 체크박스 토글
    Tool: Playwright
    Steps:
      1. index.html 열기
      2. "#checklist-panel input[type='checkbox']" 첫 번째 요소 초기 상태 확인
      3. 클릭
      4. state.checklistItems[0].checked 반전 확인
    Expected Result: checked 속성 토글
    Evidence: .omo/evidence/task-8-checklist.png
  ```

  **Commit**: YES (Wave 2 전체 묶음)
  - Message: `feat(render): add renderAgents, renderTasks, renderLogs, addMemo, renderChecklist`
  - Files: `app.js`

---

- [ ] 9. 상태 변경 인터랙션

  **What to do**:
  - 에이전트 카드 클릭 → 상태 순환: `idle → running → done → idle`
    - 순환 함수 `cycleAgentStatus(agentId)` 추가
    - 상태 변경 시 `lastRunAt = new Date().toISOString()` 갱신
    - 변경 로그를 `state.logs.unshift(...)` 추가
    - `renderAgents()` 재호출
  - 작업 상태 변경: 테이블 행의 상태 셀에 `<select>` 드롭다운 추가
    - 변경 시 `state.tasks[i].status` 업데이트
    - 변경 로그 추가
    - `renderTasks()` 재호출
  - 이벤트 위임 방식으로 `.agent-card` 클릭 처리

  **Must NOT do**:
  - 이벤트 리스너를 renderAgents 내부에서 개별 추가 금지 (위임 방식 사용)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 3 (순차)
  - **Blocks**: Task 11
  - **Blocked By**: Task 4, Task 5

  **Acceptance Criteria**:
  - [ ] 에이전트 카드 클릭 3번 → idle → running → done → idle 순환
  - [ ] 상태 변경 시 로그 패널에 system 로그 추가됨
  - [ ] 작업 상태 드롭다운 변경 시 즉시 배지 업데이트

  ```
  Scenario: 에이전트 상태 순환
    Tool: Playwright
    Steps:
      1. 첫 번째 ".agent-card"의 ".badge" 초기 텍스트 확인
      2. 카드 클릭
      3. ".badge" 텍스트 변경 확인
      4. 다시 클릭
      5. 다시 변경 확인
    Expected Result: idle → running → done 순서로 변경
    Evidence: .omo/evidence/task-9-status-cycle.png
  ```

  **Commit**: YES
  - Message: `feat(interaction): add agent status cycle and task status selector`
  - Files: `app.js`

---

- [ ] 10. 필터 드롭다운 (작업 상태별)

  **What to do**:
  - `#tasks-panel` 상단에 필터 드롭다운 추가:
    `<select id="task-filter">` — 옵션: 전체, pending, in-progress, done, failed
  - `change` 이벤트 → `state.activeFilter` 업데이트 → `renderTasks(state.activeFilter)` 재호출
  - `renderTasks(filter)` 내부: `filter === "all"` ? 전체 : `.filter(t => t.status === filter)`

  **Must NOT do**:
  - 필터 변경 시 tasks 원본 배열 수정 금지 (필터링된 복사본만 사용)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (Task 11과 동시)
  - **Parallel Group**: Wave 3
  - **Blocks**: 없음
  - **Blocked By**: Task 5

  **Acceptance Criteria**:
  - [ ] "done" 필터 선택 시 done 상태 작업만 표시
  - [ ] "전체" 선택 시 모든 작업 복원
  - [ ] 필터 후 원본 `state.tasks` 배열 길이 변화 없음

  ```
  Scenario: 상태 필터 동작
    Tool: Playwright
    Steps:
      1. "#task-filter" 드롭다운에서 "done" 선택
      2. "tbody tr" 개수 확인 (done 상태 작업 수와 일치해야 함)
      3. "전체" 선택
      4. "tbody tr" 개수가 state.tasks.length와 일치 확인
    Expected Result: 필터에 따라 행 수 변화
    Evidence: .omo/evidence/task-10-filter.png
  ```

  **Commit**: YES
  - Message: `feat(filter): add task status filter dropdown`
  - Files: `app.js`, `index.html`

---

- [ ] 11. localStorage 저장/복원

  **What to do**:
  - `saveState()` 함수:
    ```js
    localStorage.setItem('agentDashboard', JSON.stringify({
      agents: state.agents,
      tasks: state.tasks,
      logs: state.logs.slice(0, 100), // 최근 100개만 저장
      checklistItems: state.checklistItems
    }))
    ```
  - `loadState()` 함수: `localStorage.getItem('agentDashboard')` → JSON.parse → state에 병합
    - 실패 시 (JSON.parse 오류) 기본 샘플 데이터 유지
  - `saveState()` 호출 시점: `addMemo()`, `cycleAgentStatus()`, `renderChecklist()` 체크 토글
  - 초기 실행 시 `loadState()` → `renderAll()` 순서

  **Must NOT do**:
  - 렌더링 함수 내부에서 saveState 호출 금지 (무한루프 위험)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (Task 10과 동시)
  - **Parallel Group**: Wave 3
  - **Blocks**: 없음 (최종 태스크)
  - **Blocked By**: Task 7, Task 8, Task 9

  **Acceptance Criteria**:
  - [ ] 메모 추가 후 새로고침 시 메모가 로그 패널에 유지됨
  - [ ] 체크 상태 변경 후 새로고침 시 체크 상태 유지됨
  - [ ] localStorage 없을 때 (최초 실행) 기본 샘플 데이터로 렌더링됨

  ```
  Scenario: 새로고침 후 상태 유지
    Tool: Playwright
    Steps:
      1. "#memo-input"에 "영속 메모 테스트" 입력 후 추가
      2. 페이지 새로고침 (F5)
      3. ".log-entry.log-memo" 중 "영속 메모 테스트" 텍스트 존재 확인
    Expected Result: 메모가 새로고침 후에도 표시됨
    Evidence: .omo/evidence/task-11-persist.png

  Scenario: 손상된 localStorage 복구
    Tool: Playwright
    Steps:
      1. localStorage.setItem('agentDashboard', 'invalid_json') 실행
      2. 페이지 새로고침
      3. 에이전트 카드 정상 렌더링 확인
    Expected Result: 기본 샘플 데이터로 정상 표시
    Evidence: .omo/evidence/task-11-corrupted-recover.png
  ```

  **Commit**: YES
  - Message: `feat(storage): add localStorage save/load with corruption recovery`
  - Files: `app.js`

---

## Final Verification Wave

- [ ] F1. **Plan Compliance Audit** — `oracle`
  Must Have 항목이 모두 구현되었는지 파일을 읽어 확인. Must NOT Have 위반(프레임워크, API 호출)이 없는지 grep. localStorage 저장/복원 동작 확인.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | VERDICT: APPROVE/REJECT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  HTML 유효성, CSS 중복/충돌, JS `console.log` 잔류, 미사용 변수, 빈 catch 블록 확인. AI 슬롭 (as any, excessive abstraction) 탐지.
  Output: `HTML [PASS/FAIL] | CSS [PASS/FAIL] | JS [PASS/FAIL] | VERDICT`

- [ ] F3. **Real QA** — `unspecified-high` (+ `playwright` skill)
  브라우저에서 index.html을 열어 모든 QA 시나리오를 직접 실행. 스크린샷 저장.
  Output: `Scenarios [N/N pass] | VERDICT`

---

## Success Criteria

### Verification Commands
```bash
# 브라우저에서 열기
start index.html

# Python 서버 대안
python -m http.server 8080
# → http://localhost:8080/index.html
```

### Final Checklist
- [ ] 4개 패널 모두 렌더링
- [ ] 에이전트 카드 상태 순환 동작
- [ ] 작업 상태 필터 동작
- [ ] 메모 추가 즉시 반영
- [ ] 체크리스트 토글 동작
- [ ] 새로고침 후 상태 유지
