# 🤖 멀티 에이전트 오케스트레이션 관리 대시보드

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Storage](https://img.shields.io/badge/localStorage-기반-lightgrey?style=flat)

---

## 📌 개요

9개 역할의 AI 에이전트를 한 화면에서 관리하는 순수 바닐라 웹 대시보드다. 에이전트 상태 추적, 작업 목록 관리, 실시간 로그 기록, 모델 사용 전략 체크리스트를 제공한다. 프레임워크 없이 HTML/CSS/JS만으로 구현되어 있으며, 모든 상태는 `localStorage`에 자동 저장된다.

---

## ✨ 주요 기능

- **🧑‍💼 에이전트 카드 패널**: 9개 에이전트의 현재 상태(idle / running / done / error)를 카드로 표시. 카드 클릭 시 상태가 순환 전환되고 로그에 자동 기록된다.
- **📋 작업 목록 패널**: 작업 ID, 요약, 상태, 담당 에이전트, 생성 시각을 테이블로 표시. 상태 드롭다운으로 즉시 변경 가능하며 필터로 원하는 상태만 볼 수 있다.
- **📝 로그 / 메모 패널**: 시스템 이벤트와 에이전트 활동이 타임라인으로 쌓인다. 텍스트 입력창에서 직접 메모를 추가할 수 있고, 최대 200개 항목을 유지한다.
- **🧠 모델 사용 전략 체크리스트**: Claude, GPT-4o, Gemini, 소형 모델별 적합한 작업 유형을 체크리스트로 관리한다. 체크 상태는 localStorage에 저장된다.

---

## 🖼️ 레이아웃

```
┌─────────────────────────────────────────────────────────────┐
│  🤖 Agent Orchestration Dashboard    [Running: 3] [Error: 1] │
├──────────────────┬──────────────────────┬───────────────────┤
│  🧑‍💼 에이전트      │  📋 작업 목록          │  📝 로그 / 메모    │
│                  │  [필터: 전체 ▼]        │                   │
│  [카드] [카드]   │  ID | 요약 | 상태 | .. │  ⚙️ 시스템 로그    │
│  [카드] [카드]   │  ─────────────────── │  🤖 에이전트 로그  │
│  [카드] [카드]   │  TASK-001 | ... | ▼  │  📝 메모           │
│  [카드] [카드]   │  TASK-002 | ... | ▼  │  ─────────────── │
│  [카드]          │  TASK-003 | ... | ▼  │  [메모 입력창]     │
│                  │                      │  [추가 버튼]       │
├──────────────────┴──────────────────────┴───────────────────┤
│  🧠 모델 사용 전략 체크리스트                                  │
│  [claude] 긴 문서 요약  [gpt-4o] 코드 생성  [gemini] 멀티모달 │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 파일 구조

```
20260521-workshop/
├── index.html       # 대시보드 HTML 구조. 4개 패널 레이아웃 정의
├── style.css        # 전체 스타일. CSS 변수, 그리드, 카드, 배지, 로그 스타일
├── app.js           # 상태 관리, 렌더링, 이벤트 처리, localStorage 연동
├── AGENTS.md        # 에이전트 역할 정의 및 공통 원칙 (전역 지침서)
└── agent-team.md    # 9개 에이전트 상세 명세 (입력/출력/도구/완료 기준)
```

---

## 🚀 실행 방법

파일을 직접 브라우저에서 열면 `localStorage` 접근이 제한될 수 있다. Python 내장 서버를 사용하는 것을 권장한다.

```bash
# 프로젝트 폴더에서 실행
python -m http.server 8090
```

브라우저에서 아래 주소로 접속한다.

```
http://localhost:8090/index.html
```

Node.js 환경이라면 `npx serve .`도 동일하게 동작한다.

---

## 🗂️ 데이터 모델

모든 데이터는 `localStorage`의 `agentDashboard` 키에 JSON으로 저장된다.

```js
// Agent: 에이전트 상태 정보
{
  id: "agent-orchestrator",       // 고유 식별자
  name: "오케스트레이터",           // 표시 이름
  role: "전체 흐름 조정, 작업 분배", // 역할 설명
  status: "running",              // "idle" | "running" | "done" | "error"
  lastRunAt: "2026-05-21T..."     // 마지막 실행 시각 (ISO 8601)
}

// Task: 작업 항목
{
  id: "TASK-001",                 // 작업 ID
  summary: "에이전트 카드 UI 설계", // 작업 요약
  status: "done",                 // "pending" | "in-progress" | "done" | "failed"
  assignedAgentId: "agent-frontend", // 담당 에이전트 ID
  createdAt: "2026-05-21T..."     // 생성 시각 (ISO 8601)
}

// LogEntry: 로그 항목
{
  id: "log-001",                  // 고유 ID
  type: "system",                 // "system" | "agent" | "memo"
  agentId: "agent-qa",            // 관련 에이전트 ID (없으면 null)
  level: "info",                  // "info" | "warn" | "error"
  message: "로그 메시지",          // 내용
  createdAt: "2026-05-21T..."     // 생성 시각 (ISO 8601)
}

// ChecklistItem: 모델 전략 체크리스트
{
  id: "cl-001",
  model: "claude",                // "claude" | "gpt-4o" | "gemini" | "other"
  title: "긴 문서 요약 및 구조화",
  description: "문맥 이해가 중요한 분석 작업에 사용",
  checked: true,                  // 체크 여부
  tags: ["planning", "analysis"]  // 분류 태그
}
```

---

## 🧑‍💼 에이전트 목록

| 에이전트 | 역할 | 주요 산출물 |
|---|---|---|
| 오케스트레이터 | 전체 흐름 조정, 작업 분배, 상태 통합 | 작업 분배 계획, 실행 순서 |
| 기획/PM 에이전트 | 요구사항 정리, 우선순위 설정, 수용 기준 정의 | 기능 정의서, 마일스톤 |
| UI/UX 디자이너 | 정보 구조, 사용자 흐름, 화면 설계 | 와이어프레임, 디자인 시스템 |
| 프론트엔드 개발자 | 대시보드 UI 구현, 상태 연동 | 반응형 웹 UI, 컴포넌트 |
| 백엔드 개발자 | API, 작업 큐, 상태 저장, 이벤트 처리 | REST API, 작업 큐 로직 |
| 리뷰/검수 에이전트 | 결과물 검토, 리스크 식별, 승인 판단 | 리뷰 코멘트, 승인/반려 |
| QA/테스트 에이전트 | 기능 검증, 회귀 테스트, 버그 리포트 | 테스트 케이스, 버그 리포트 |
| DevOps/관측성 에이전트 | 배포, 모니터링, 로그, 알림 관리 | 배포 설정, 알림 규칙 |
| 감사/추적 에이전트 | 실행 이력, 감사 로그, 재현성 확보 | 감사 로그, 추적 ID |

---

## 🖱️ 인터랙션 가이드

| 동작 | 방법 |
|---|---|
| 에이전트 상태 변경 | 에이전트 카드 클릭 (idle → running → done 순환) |
| 작업 상태 변경 | 작업 목록의 상태 드롭다운 선택 |
| 작업 필터링 | 작업 목록 상단 필터 드롭다운 (전체 / pending / in-progress / done / failed) |
| 메모 추가 | 로그 패널 하단 입력창 작성 후 "추가" 버튼 클릭 또는 `Ctrl+Enter` |
| 체크리스트 토글 | 체크리스트 항목 클릭으로 체크/해제 |
| 상태 자동 저장 | 모든 변경은 localStorage에 자동 저장됨 (새로고침 후에도 유지) |

---

## 🛠️ 기술 스택

| 항목 | 내용 |
|---|---|
| 마크업 | HTML5 (시맨틱 태그, `lang="ko"`) |
| 스타일 | CSS3 (CSS 변수, Grid, Flexbox, 반응형 미디어 쿼리) |
| 로직 | 바닐라 JavaScript ES6+ (프레임워크 없음) |
| 상태 저장 | `localStorage` (`agentDashboard` 키, JSON 직렬화) |
| 외부 의존성 | 없음 (CDN, npm 패키지 미사용) |
