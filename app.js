const defaultAgents = [
  { id: "agent-orchestrator", name: "오케스트레이터", role: "전체 흐름 조정, 작업 분배, 상태 통합", status: "running", lastRunAt: new Date(Date.now() - 60000).toISOString() },
  { id: "agent-pm", name: "기획/PM 에이전트", role: "요구사항 정리, 작업을 작은 단위로 쪼갠다", status: "done", lastRunAt: new Date(Date.now() - 300000).toISOString() },
  { id: "agent-uxdesigner", name: "UI/UX 디자이너", role: "대시보드 정보 구조와 화면 흐름을 설계한다", status: "idle", lastRunAt: new Date(Date.now() - 600000).toISOString() },
  { id: "agent-frontend", name: "프론트엔드 개발자", role: "오케스트레이션 대시보드 UI를 구현한다", status: "running", lastRunAt: new Date(Date.now() - 30000).toISOString() },
  { id: "agent-backend", name: "백엔드 개발자", role: "작업 배분, 상태 저장, 이벤트 처리, API 담당", status: "idle", lastRunAt: new Date(Date.now() - 900000).toISOString() },
  { id: "agent-reviewer", name: "리뷰/검수 에이전트", role: "다른 에이전트 결과를 비판적으로 검토한다", status: "idle", lastRunAt: new Date(Date.now() - 1200000).toISOString() },
  { id: "agent-qa", name: "QA/테스트 에이전트", role: "대시보드와 워크플로우 품질을 검증한다", status: "error", lastRunAt: new Date(Date.now() - 45000).toISOString() },
  { id: "agent-devops", name: "DevOps/관측성 에이전트", role: "배포, 모니터링, 로그, 알림을 관리한다", status: "done", lastRunAt: new Date(Date.now() - 180000).toISOString() },
  { id: "agent-auditor", name: "감사/추적 에이전트", role: "에이전트 행동과 산출물을 기록해 재현성 보장", status: "running", lastRunAt: new Date(Date.now() - 20000).toISOString() },
];

const defaultTasks = [
  { id: "TASK-001", summary: "에이전트 카드 UI 설계 및 상태 배지 구현", status: "done", assignedAgentId: "agent-frontend", createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: "TASK-002", summary: "작업 큐 API 명세서 초안 작성", status: "done", assignedAgentId: "agent-pm", createdAt: new Date(Date.now() - 3000000).toISOString() },
  { id: "TASK-003", summary: "로그 스트림 렌더링 함수 구현", status: "in-progress", assignedAgentId: "agent-frontend", createdAt: new Date(Date.now() - 1800000).toISOString() },
  { id: "TASK-004", summary: "localStorage 저장/복원 로직 검증", status: "in-progress", assignedAgentId: "agent-qa", createdAt: new Date(Date.now() - 900000).toISOString() },
  { id: "TASK-005", summary: "반응형 CSS 그리드 레이아웃 작성", status: "pending", assignedAgentId: "agent-uxdesigner", createdAt: new Date(Date.now() - 600000).toISOString() },
  { id: "TASK-006", summary: "감사 로그 포맷 정의 및 타임라인 뷰 설계", status: "failed", assignedAgentId: "agent-auditor", createdAt: new Date(Date.now() - 300000).toISOString() },
];

const defaultLogs = [
  { id: "log-001", type: "system", agentId: null, level: "info", message: "대시보드 초기화 완료", createdAt: new Date(Date.now() - 10000).toISOString() },
  { id: "log-002", type: "agent", agentId: "agent-orchestrator", level: "info", message: "TASK-003 실행 명령 전달 → 프론트엔드 에이전트", createdAt: new Date(Date.now() - 25000).toISOString() },
  { id: "log-003", type: "agent", agentId: "agent-qa", level: "error", message: "TASK-004: JSON.parse 오류 발생 — localStorage 데이터 손상 의심", createdAt: new Date(Date.now() - 40000).toISOString() },
  { id: "log-004", type: "agent", agentId: "agent-frontend", level: "info", message: "renderLogs() 함수 초안 작성 완료", createdAt: new Date(Date.now() - 55000).toISOString() },
  { id: "log-005", type: "system", agentId: null, level: "warn", message: "에이전트 QA 상태가 error로 전환됨", createdAt: new Date(Date.now() - 70000).toISOString() },
  { id: "log-006", type: "agent", agentId: "agent-auditor", level: "info", message: "TASK-002 완료 이벤트 기록됨 (추적 ID: TRK-20260521-002)", createdAt: new Date(Date.now() - 120000).toISOString() },
  { id: "log-007", type: "agent", agentId: "agent-devops", level: "info", message: "배포 파이프라인 완료 — 스테이징 환경 정상", createdAt: new Date(Date.now() - 180000).toISOString() },
  { id: "log-008", type: "system", agentId: null, level: "info", message: "작업 큐 상태 동기화 완료 (6개 작업)", createdAt: new Date(Date.now() - 240000).toISOString() },
  { id: "log-009", type: "agent", agentId: "agent-pm", level: "info", message: "TASK-001 수용 기준 검토 완료 — 승인", createdAt: new Date(Date.now() - 300000).toISOString() },
  { id: "log-010", type: "system", agentId: null, level: "info", message: "시스템 시작됨", createdAt: new Date(Date.now() - 360000).toISOString() },
];

const defaultChecklistItems = [
  { id: "cl-001", model: "claude", title: "긴 문서 요약 및 구조화", description: "문맥 이해가 중요한 분석·정리·설계 작업에 사용", checked: true, tags: ["planning", "analysis", "long-context"] },
  { id: "cl-002", model: "claude", title: "에이전트 역할 설계", description: "복잡한 오케스트레이션 로직과 역할 분리 설계", checked: true, tags: ["architecture", "orchestration"] },
  { id: "cl-003", model: "gpt-4o", title: "코드 생성 및 리팩토링", description: "함수·클래스·모듈 단위 코드 생성 및 개선", checked: false, tags: ["coding", "generation"] },
  { id: "cl-004", model: "gpt-4o", title: "API 명세서 초안 작성", description: "REST/GraphQL 엔드포인트 설계 및 OpenAPI 스펙 생성", checked: true, tags: ["api", "documentation"] },
  { id: "cl-005", model: "gemini", title: "멀티모달 분석", description: "이미지·다이어그램 포함 문서 분석 및 UI 스크린샷 리뷰", checked: false, tags: ["vision", "multimodal"] },
  { id: "cl-006", model: "gemini", title: "대규모 컨텍스트 처리", description: "1M 토큰 이상의 코드베이스 전체 분석에 사용", checked: false, tags: ["long-context", "search"] },
  { id: "cl-007", model: "other", title: "소형 분류/라우팅 작업", description: "단순 분기·라우팅·템플릿 채우기는 소형 모델(3B~7B) 활용", checked: true, tags: ["routing", "classification", "small-model"] },
];

const STATUS = {
  AGENT: { IDLE: "idle", RUNNING: "running", ERROR: "error", DONE: "done" },
  TASK: { PENDING: "pending", IN_PROGRESS: "in-progress", DONE: "done", FAILED: "failed" },
};

const state = {
  agents: [...defaultAgents],
  tasks: [...defaultTasks],
  logs: [...defaultLogs],
  checklistItems: [...defaultChecklistItems],
  activeFilter: "all",
};

function trimLogs() {
  if (state.logs.length > 200) {
    state.logs = state.logs.slice(0, 200);
  }
}

function loadState() {
  try {
    if (typeof localStorage === "undefined") {
      return;
    }

    const raw = localStorage.getItem("agentDashboard");
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.agents)) {
      state.agents = parsed.agents;
    }
    if (Array.isArray(parsed.tasks)) {
      state.tasks = parsed.tasks;
    }
    if (Array.isArray(parsed.logs)) {
      state.logs = parsed.logs;
    }
    if (Array.isArray(parsed.checklistItems)) {
      state.checklistItems = parsed.checklistItems;
    }

    trimLogs();
  } catch (_error) {
    state.agents = [...defaultAgents];
    state.tasks = [...defaultTasks];
    state.logs = [...defaultLogs];
    state.checklistItems = [...defaultChecklistItems];
    state.activeFilter = "all";
  }
}

function saveState() {
  try {
    if (typeof localStorage === "undefined") {
      return;
    }

    localStorage.setItem(
      "agentDashboard",
      JSON.stringify({
        agents: state.agents,
        tasks: state.tasks,
        logs: state.logs.slice(0, 100),
        checklistItems: state.checklistItems,
      })
    );
  } catch (_error) {
    console.warn("saveState() failed");
  }
}

function renderAll() {
  renderAgents();
  renderTasks(state.activeFilter);
  renderLogs();
  renderChecklist();
  updateStats();
  initEvents();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateStats() {
  const running = state.agents.filter(a => a.status === STATUS.AGENT.RUNNING).length;
  const error   = state.agents.filter(a => a.status === STATUS.AGENT.ERROR).length;
  const done    = state.agents.filter(a => a.status === STATUS.AGENT.DONE).length;
  const rEl = document.getElementById('stat-running');
  const eEl = document.getElementById('stat-error');
  const dEl = document.getElementById('stat-done');
  if (rEl) rEl.textContent = 'Running: ' + running;
  if (eEl) eEl.textContent = 'Error: ' + error;
  if (dEl) dEl.textContent = 'Done: ' + done;
}

function renderAgents() {
  const container = document.getElementById('agents-list');
  if (!container) return;

  if (state.agents.length === 0) {
    container.innerHTML = '<div class="empty-state">에이전트가 없습니다.</div>';
    return;
  }

  container.innerHTML = state.agents.map(agent => {
    const timeStr = agent.lastRunAt
      ? new Date(agent.lastRunAt).toLocaleString('ko-KR')
      : '없음';
    return `<div class="agent-card" data-agent-id="${escapeHtml(agent.id)}">
      <span class="badge status-${escapeHtml(agent.status)}">${escapeHtml(agent.status)}</span>
      <div class="agent-name">${escapeHtml(agent.name)}</div>
      <div class="agent-role">${escapeHtml(agent.role)}</div>
      <div class="agent-time">마지막 실행: ${escapeHtml(timeStr)}</div>
    </div>`;
  }).join('');

  updateStats();
}

function renderTasks(filter) {
  const f = filter || state.activeFilter || 'all';
  const container = document.getElementById('tasks-list');
  if (!container) return;

  const filtered = f === 'all'
    ? state.tasks
    : state.tasks.filter(t => t.status === f);

  if (filtered.length === 0) {
    container.innerHTML = '<div class="empty-state">작업이 없습니다.</div>';
    return;
  }

  const agentName = (id) => {
    const a = state.agents.find(ag => ag.id === id);
    return a ? a.name : id || '-';
  };

  const rows = filtered.map(task => {
    const createdStr = new Date(task.createdAt).toLocaleString('ko-KR');
    return `<tr>
      <td>${escapeHtml(task.id)}</td>
      <td><span class="text-ellipsis" title="${escapeHtml(task.summary)}">${escapeHtml(task.summary)}</span></td>
      <td>
        <select class="task-status-select" data-task-id="${escapeHtml(task.id)}">
          ${['pending','in-progress','done','failed'].map(s =>
            `<option value="${s}"${task.status === s ? ' selected' : ''}>${s}</option>`
          ).join('')}
        </select>
      </td>
      <td>${escapeHtml(agentName(task.assignedAgentId))}</td>
      <td>${escapeHtml(createdStr)}</td>
    </tr>`;
  }).join('');

  container.innerHTML = `<table class="tasks-table">
    <thead>
      <tr>
        <th>ID</th><th>요약</th><th>상태</th><th>담당 에이전트</th><th>생성 시각</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function renderLogs() {
  const container = document.getElementById('logs-stream');
  if (!container) return;

  const sorted = [...state.logs].sort((a, b) =>
    new Date(b.createdAt) - new Date(a.createdAt)
  );

  if (sorted.length === 0) {
    container.innerHTML = '<div class="empty-state">로그가 없습니다.</div>';
    return;
  }

  const iconMap = { system: '⚙️', agent: '🤖', memo: '📝' };

  container.innerHTML = sorted.map(log => {
    const icon = iconMap[log.type] || '📌';
    const timeStr = new Date(log.createdAt).toLocaleString('ko-KR');
    const agentLabel = log.agentId
      ? (state.agents.find(a => a.id === log.agentId) || {}).name || log.agentId
      : '';
    return `<div class="log-entry log-${escapeHtml(log.type)} log-${escapeHtml(log.level)}">
      <span class="log-icon">${icon}</span>
      <div>
        <div class="log-meta">
          <span>${escapeHtml(timeStr)}</span>
          ${agentLabel ? `<span>${escapeHtml(agentLabel)}</span>` : ''}
          <span class="badge status-${escapeHtml(log.level === 'error' ? 'error' : log.level === 'warn' ? 'pending' : 'done')}">${escapeHtml(log.level)}</span>
        </div>
        <div class="log-message">${escapeHtml(log.message)}</div>
      </div>
    </div>`;
  }).join('');

  container.scrollTop = container.scrollHeight;
}

function addMemo() {
  const input = document.getElementById('memo-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const newLog = {
    id: 'log-' + Date.now(),
    type: 'memo',
    agentId: null,
    level: 'info',
    message: text,
    createdAt: new Date().toISOString(),
  };

  state.logs.unshift(newLog);
  trimLogs();
  renderLogs();
  if (typeof saveState === 'function') saveState();
  input.value = '';
}

function cycleAgentStatus(agentId) {
  const agent = state.agents.find(a => a.id === agentId);
  if (!agent) return;

  const cycle = [STATUS.AGENT.IDLE, STATUS.AGENT.RUNNING, STATUS.AGENT.DONE];
  const idx = cycle.indexOf(agent.status);
  agent.status = cycle[(idx + 1) % cycle.length];
  agent.lastRunAt = new Date().toISOString();

  const agentName = agent.name;
  state.logs.unshift({
    id: 'log-' + Date.now(),
    type: 'system',
    agentId: agentId,
    level: 'info',
    message: `에이전트 "${agentName}" 상태 변경 → ${agent.status}`,
    createdAt: new Date().toISOString(),
  });
  trimLogs();
  renderAgents();
  renderLogs();
  saveState();
}

function renderChecklist() {
  const container = document.getElementById('checklist-list');
  if (!container) return;

  if (state.checklistItems.length === 0) {
    container.innerHTML = '<div class="empty-state">체크리스트가 없습니다.</div>';
    return;
  }

  container.innerHTML = state.checklistItems.map((item, idx) => {
    const modelClass = 'model-' + escapeHtml(item.model.replace(/[^a-z0-9-]/g, ''));
    const tags = (item.tags || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
    return `<label class="checklist-item${item.checked ? ' checked' : ''}" data-idx="${idx}">
      <input type="checkbox" ${item.checked ? 'checked' : ''} data-idx="${idx}">
      <div class="checklist-body">
        <span class="model-badge ${modelClass}">${escapeHtml(item.model)}</span>
        <div class="checklist-title">${escapeHtml(item.title)}</div>
        <div class="checklist-desc">${escapeHtml(item.description)}</div>
        <div class="checklist-tags">${tags}</div>
      </div>
    </label>`;
  }).join('');
}

function initEvents() {
  const submitBtn = document.getElementById('memo-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', addMemo);
  }

  const memoInput = document.getElementById('memo-input');
  if (memoInput) {
    memoInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        addMemo();
      }
    });
  }

  const checklistEl = document.getElementById('checklist-list');
  if (checklistEl) {
    checklistEl.addEventListener('change', function(e) {
      if (e.target.type === 'checkbox') {
        const idx = parseInt(e.target.dataset.idx, 10);
        if (!isNaN(idx) && state.checklistItems[idx] !== undefined) {
          state.checklistItems[idx].checked = e.target.checked;
          const label = e.target.closest('.checklist-item');
          if (label) label.classList.toggle('checked', e.target.checked);
          if (typeof saveState === 'function') saveState();
        }
      }
    });
  }

  const agentsList = document.getElementById('agents-list');
  if (agentsList) {
    agentsList.addEventListener('click', function(e) {
      const card = e.target.closest('.agent-card');
      if (card) {
        const agentId = card.dataset.agentId;
        if (agentId) cycleAgentStatus(agentId);
      }
    });
  }

  const tasksList = document.getElementById('tasks-list');
  if (tasksList) {
    tasksList.addEventListener('change', function(e) {
      if (e.target.classList.contains('task-status-select')) {
        const taskId = e.target.dataset.taskId;
        const newStatus = e.target.value;
        const task = state.tasks.find(t => t.id === taskId);
        if (task) {
          task.status = newStatus;
          state.logs.unshift({
            id: 'log-' + Date.now(),
            type: 'system',
            agentId: null,
            level: 'info',
            message: `작업 "${taskId}" 상태 변경 → ${newStatus}`,
            createdAt: new Date().toISOString(),
          });
          trimLogs();
          renderTasks(state.activeFilter);
          renderLogs();
          saveState();
        }
      }
    });
  }

  const taskFilter = document.getElementById('task-filter');
  if (taskFilter) {
    taskFilter.addEventListener('change', function(e) {
      state.activeFilter = e.target.value;
      renderTasks(state.activeFilter);
    });
  }
}

loadState();
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", renderAll);
}
