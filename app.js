/**********************
 * 工具函式
 **********************/
const $ = id => document.getElementById(id);
const bind = (id, evt, fn) => {
  const el = $(id);
  if (el) el.addEventListener(evt, fn);
};

// 數字千分位
const formatNum = (num) => {
  if (num === null || num === undefined || isNaN(num)) return '-';
  return Number(num).toLocaleString('en-US');
};

// 狀態對應樣式
const getStatusConfig = (code) => {
  const map = {
    'S': { label: '成功', class: 'success', icon: 'ri-check-line' },
    'F': { label: '失敗', class: 'fail', icon: 'ri-close-line' },
    'Y': { label: '異常', class: 'warn', icon: 'ri-alert-line' },
    'Default': { label: code || '-', class: '', icon: '' }
  };
  return map[code] || map['Default'];
};

/**********************
 * 狀態管理
 **********************/
const state = {
  data: [],
  filtered: [],
  page: 1,
  pageSize: 15, // 稍微減少每頁筆數以適配高度
  sortKey: "start_time",
  sortDir: "desc"
};

/**********************
 * 假資料 (保留原有結構，模擬多一點資料)
 **********************/
// 這裡僅用一段簡單的產生器擴充資料量，實務上請接 API
const generateMockData = () => {
  const base = {"step_log_id": 1, "run_id": "20251211001", "account_no": "9819940", "product": "TX", "month": "202501", "strategy_type": "Alpha", "step_seq": 1, "step_type": "CHECK", "step_sub_type": "RiskCheck", "order_price": 23000, "order_qty": 5, "msg_status": "S", "message_content": "Check Pass", "start_time": "2025-12-11 09:00:01.123"};
  const list = [];
  for(let i=0; i<50; i++) {
    let item = {...base};
    item.step_log_id = i;
    item.run_id = "20251211" + String(i).padStart(3, '0');
    item.step_seq = Math.floor(Math.random() * 10) + 1;
    item.order_price = 20000 + Math.floor(Math.random() * 5000);
    item.msg_status = Math.random() > 0.8 ? "F" : "S";
    item.step_type = Math.random() > 0.5 ? "ORDER" : "CHECK";
    item.message_content = item.msg_status === "F" ? "Error: Timeout waiting for response" : "Success";
    list.push(item);
  }
  return list;
};

state.data = window.DATA || generateMockData();

/**********************
 * 核心邏輯
 **********************/

function init() {
  renderSummary(); // 初始統計
  applyFilters();  // 初始篩選(全選)
}

function renderSummary() {
  const total = state.data.length;
  // 簡單計算
  const uniqueStrategy = new Set(state.data.map(d => d.run_id)).size;
  const success = state.data.filter(d => d.msg_status === 'S').length;
  const fail = state.data.filter(d => d.msg_status !== 'S').length; // 包含 F 和其他

  if($("strategyCount")) $("strategyCount").textContent = uniqueStrategy;
  
  // 這些會隨篩選變動，但這裡先算總體給你看 Dashboard 感覺
  // 實務上可能要分「總體數據」跟「篩選後數據」
}

function applyFilters() {
  const f_run = $("filter_run_id").value.trim().toLowerCase();
  const f_acc = $("filter_account").value.trim().toLowerCase();
  const f_prod = $("filter_product").value.trim().toLowerCase();
  const f_step = $("filter_step_type").value;
  const f_status = $("filter_status").value;

  state.filtered = state.data.filter(item => {
    if (f_run && !String(item.run_id).toLowerCase().includes(f_run)) return false;
    if (f_acc && !String(item.account_no).toLowerCase().includes(f_acc)) return false;
    if (f_prod && !String(item.product).toLowerCase().includes(f_prod)) return false;
    if (f_step && item.step_type !== f_step) return false;
    if (f_status && item.msg_status !== f_status) return false;
    return true;
  });

  state.page = 1;
  sortData();
  updateSummaryChips();
  renderTable();
  updateStats();
}

function updateStats() {
  const total = state.filtered.length;
  const success = state.filtered.filter(d => d.msg_status === 'S').length;
  const fail = total - success;
  const rate = total === 0 ? 0 : Math.round((success / total) * 100);

  if($("filteredCount")) $("filteredCount").textContent = formatNum(total);
  if($("successCount")) $("successCount").textContent = formatNum(success);
  if($("failCount")) $("failCount").textContent = formatNum(fail);
  if($("successRate")) $("successRate").textContent = rate + "%";
}

function updateSummaryChips() {
  const container = $("activeFilters");
  if(!container) return;
  
  const entries = [
    ["RunID", $("filter_run_id").value],
    ["Acct", $("filter_account").value],
    ["Prod", $("filter_product").value],
    ["Step", $("filter_step_type").value],
    ["Status", $("filter_status").value],
  ].filter(x => x[1]);

  if(entries.length === 0){
    container.innerHTML = `<span style="color:var(--text-secondary); font-size:12px;">顯示全部資料</span>`;
    return;
  }

  container.innerHTML = entries.map(([k, v]) => `
    <div class="filter-tag">
      <span>${k}:</span><b>${v}</b>
    </div>
  `).join("");
}

function sortData() {
  const k = state.sortKey;
  const d = state.sortDir === "asc" ? 1 : -1;
  state.filtered.sort((a, b) => {
    if (a[k] < b[k]) return -1 * d;
    if (a[k] > b[k]) return 1 * d;
    return 0;
  });
  
  // 更新 UI 排序圖示 (簡單處理)
  const ths = document.querySelectorAll("th[data-k]");
  ths.forEach(th => {
    th.querySelector(".sort-icon")?.setAttribute("class", "ri-arrow-up-down-line sort-icon"); // reset
    if (th.dataset.k === k) {
      const icon = state.sortDir === "asc" ? "ri-arrow-up-line" : "ri-arrow-down-line";
      th.querySelector(".sort-icon").setAttribute("class", `${icon} sort-icon`);
      th.style.color = "var(--text-primary)";
    } else {
      th.style.color = "";
    }
  });
}

function renderTable() {
  const start = (state.page - 1) * state.pageSize;
  const end = start + state.pageSize;
  const pageData = state.filtered.slice(start, end);
  
  const tbody = $("tb");
  if (!tbody) return;

  tbody.innerHTML = pageData.map(row => {
    const status = getStatusConfig(row.msg_status);
    const detailId = `detail_${row.step_log_id}`;
    
    // 主行
    const mainRow = `
      <tr>
        <td class="center">
          <button class="expand-btn" data-target="${detailId}">
            <i class="ri-arrow-right-s-line"></i>
          </button>
        </td>
        <td class="mono">${row.run_id}</td>
        <td class="mono">${row.account_no}</td>
        <td>${row.product} <span style="color:var(--text-secondary); font-size:11px;">${row.month}</span></td>
        <td>${row.strategy_type}</td>
        <td class="right mono">${row.step_seq}</td>
        <td><span style="background:#27272a; padding:2px 6px; border-radius:4px; font-size:11px;">${row.step_type}</span></td>
        <td class="mono" style="font-size:12px;">${row.start_time?.split('.')[0] || '-'}</td>
        <td>
          <span class="status-badge ${status.class}">
            <i class="${status.icon}"></i> ${status.label}
          </span>
        </td>
      </tr>
    `;

    // 詳細資料行 (Bento Grid Style)
    const detailRow = `
      <tr id="${detailId}" class="detail-row">
        <td colspan="9">
          <div class="detail-content">
            <div class="detail-group">
               <div class="detail-item">
                 <span class="detail-label">Sub Type</span>
                 <span class="detail-value">${row.step_sub_type || '-'}</span>
               </div>
               <div class="detail-item">
                 <span class="detail-label">Log ID</span>
                 <span class="detail-value mono">${row.step_log_id}</span>
               </div>
            </div>

            <div class="detail-group">
               <div class="detail-item">
                 <span class="detail-label">Order Price</span>
                 <span class="detail-value mono">${formatNum(row.order_price)}</span>
               </div>
               <div class="detail-item">
                 <span class="detail-label">Order Qty</span>
                 <span class="detail-value mono">${formatNum(row.order_qty)}</span>
               </div>
            </div>

            <div class="detail-group">
               <div class="detail-item">
                 <span class="detail-label">Filled Qty</span>
                 <span class="detail-value mono">${formatNum(row.filled_qty)}</span>
               </div>
               <div class="detail-item">
                 <span class="detail-label">Filled Price</span>
                 <span class="detail-value mono">${formatNum(row.filled_price)}</span>
               </div>
            </div>
            
            <div class="detail-msg ${row.msg_status !== 'S' ? 'error' : ''}">
              <div style="margin-bottom:4px; color:var(--text-secondary);">SYSTEM MESSAGE:</div>
              ${row.message_content || 'No message logged.'}
            </div>
          </div>
        </td>
      </tr>
    `;

    return mainRow + detailRow;
  }).join("");

  // Update Pagination UI
  const totalPages = Math.ceil(state.filtered.length / state.pageSize);
  if($("pageInfo")) $("pageInfo").textContent = `Page ${state.page} of ${totalPages || 1} (${state.filtered.length} items)`;
  $("prevBtn").disabled = state.page === 1;
  $("nextBtn").disabled = state.page >= totalPages;
}

/**********************
 * 事件綁定
 **********************/
bind("applyBtn", "click", applyFilters);
bind("resetBtn", "click", () => {
  document.querySelectorAll("input").forEach(i => i.value = "");
  document.querySelectorAll("select").forEach(s => s.selectedIndex = 0);
  applyFilters();
});
bind("prevBtn", "click", () => { if(state.page > 1) { state.page--; renderTable(); }});
bind("nextBtn", "click", () => { 
  const totalPages = Math.ceil(state.filtered.length / state.pageSize);
  if(state.page < totalPages) { state.page++; renderTable(); }
});

// 表格展開/收合事件代理
const tb = $("tb");
if (tb) {
  tb.addEventListener("click", e => {
    const btn = e.target.closest(".expand-btn");
    if (!btn) return;
    
    const targetId = btn.dataset.target;
    const row = document.getElementById(targetId);
    
    if (row) {
      const isOpen = row.classList.toggle("is-open");
      btn.classList.toggle("is-open", isOpen);
    }
  });
}

// 排序事件
document.querySelectorAll("th[data-k]").forEach(th => {
  th.addEventListener("click", () => {
    const k = th.dataset.k;
    if (state.sortKey === k) {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = k;
      state.sortDir = "desc";
    }
    sortData();
    renderTable();
  });
});

// 初始化
init();