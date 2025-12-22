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
  sortDir: "desc",
  showStepSeq999: true
};

/**********************
 * 範例資料
 **********************/
const sampleData = [
  {
    "step_log_id": 1,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_MESSAGE_STATE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": "Y",
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:01",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 2,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_RISK_STATE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": "DIRECT",
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:02",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 3,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 5,
    "required_qty_recheck": 5,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:03",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 4,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_LIMIT_UP_DOWN",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": "N",
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:04",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 5,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "1",
    "step_type": "CANCEL",
    "step_sub_type": "DELETE_NON_REVERSE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:05",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 6,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "2",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:06",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 7,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "3",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_L5_ROD",
    "order_no": "2y0001",
    "order_side": "B",
    "order_price_type": "LMT",
    "order_price": 10500,
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:07",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 8,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "4",
    "step_type": "WAIT",
    "step_sub_type": "WAIT_2S",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:08",
    "end_time": "2025-01-01 09:00:04",
    "operator_id": "06105"
  },
  {
    "step_log_id": 9,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "5",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:09",
    "end_time": "2025-01-01 09:00:05",
    "operator_id": "06105"
  },
  {
    "step_log_id": 10,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 3,
    "required_qty_recheck": 3,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:10",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 11,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "6",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_L5_ROD",
    "order_no": "2y0002",
    "order_side": "B",
    "order_price_type": "LMT",
    "order_price": 10520,
    "order_qty": 3,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:11",
    "end_time": "2025-01-01 09:00:05",
    "operator_id": "06105"
  },
  {
    "step_log_id": 12,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "7",
    "step_type": "WAIT",
    "step_sub_type": "WAIT_2S",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:12",
    "end_time": "2025-01-01 09:00:08",
    "operator_id": "06105"
  },
  {
    "step_log_id": 13,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "8",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:13",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 14,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 2,
    "required_qty_recheck": 2,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:14",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 15,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "9",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_RANGE_MKT",
    "order_no": "2y0003",
    "order_side": "B",
    "order_price_type": "E",
    "order_price": "E",
    "order_qty": 2,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:15",
    "end_time": "2025-01-01 09:00:09",
    "operator_id": "06105"
  },
  {
    "step_log_id": 17,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "10",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:17",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 16,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 1,
    "required_qty_recheck": 1,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:16",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 18,
    "run_id": "202512110000001",
    "account_no": "9819940",
    "product": "TX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "11",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_MKT",
    "order_no": null,
    "order_side": "MKT",
    "order_price_type": "MKT",
    "order_price": 1,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:18",
    "end_time": "2025-01-01 09:00:10",
    "operator_id": "06105"
  },
  {
    "step_log_id": 19,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_MESSAGE_STATE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": "Y",
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:19",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 20,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_RISK_STATE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": "DIRECT",
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:20",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 21,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 5,
    "required_qty_recheck": 5,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:21",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 22,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_LIMIT_UP_DOWN",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": "Y",
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:22",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 23,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "1",
    "step_type": "CANCEL",
    "step_sub_type": "DELETE_NON_REVERSE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:23",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 24,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "2",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:24",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 25,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "3",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_RANGE_MKT",
    "order_no": "2y0004",
    "order_side": "B",
    "order_price_type": "E",
    "order_price": "E",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:25",
    "end_time": "2025-01-01 09:00:09",
    "operator_id": "06105"
  },
  {
    "step_log_id": 26,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "4",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:26",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 27,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 5,
    "required_qty_recheck": 5,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:27",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 28,
    "run_id": "202512110000002",
    "account_no": "9819940",
    "product": "TE",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "5",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_LIMIT_UP_DOWN",
    "order_no": "2y0005",
    "order_side": "B",
    "order_price_type": "LMT",
    "order_price": "(自動匯入)",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:28",
    "end_time": "2025-01-01 09:00:10",
    "operator_id": "06105"
  },
  {
    "step_log_id": 29,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_MESSAGE_STATE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": "Y",
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:29",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 30,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_RISK_STATE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": "DIRECT",
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:30",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 31,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 15,
    "required_qty_recheck": 15,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:31",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 32,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "策略一",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_LIMIT_UP_DOWN",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": "Y",
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:32",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 33,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "1",
    "step_type": "CANCEL",
    "step_sub_type": "DELETE_NON_REVERSE",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:33",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 34,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "2",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:34",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 35,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "3_1",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_RANGE_MKT",
    "order_no": "2y0006",
    "order_side": "B",
    "order_price_type": "E",
    "order_price": "E",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:35",
    "end_time": "2025-01-01 09:00:09",
    "operator_id": "06105"
  },
  {
    "step_log_id": 36,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "3_2",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_RANGE_MKT",
    "order_no": "2y0007",
    "order_side": "B",
    "order_price_type": "E",
    "order_price": "E",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:36",
    "end_time": "2025-01-01 09:00:09",
    "operator_id": "06105"
  },
  {
    "step_log_id": 37,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "3_3",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_RANGE_MKT",
    "order_no": "2y0008",
    "order_side": "B",
    "order_price_type": "E",
    "order_price": "E",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:37",
    "end_time": "2025-01-01 09:00:09",
    "operator_id": "06105"
  },
  {
    "step_log_id": 38,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "4",
    "step_type": "INQUIRY",
    "step_sub_type": "INQUIRY",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:38",
    "end_time": "2025-01-01 09:00:01",
    "operator_id": "06105"
  },
  {
    "step_log_id": 39,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "999",
    "step_type": "CHECK",
    "step_sub_type": "CHECK_QTY_MATCH",
    "order_no": null,
    "order_side": null,
    "order_price_type": null,
    "order_price": null,
    "order_qty": null,
    "filled_qty": null,
    "required_qty_step": 15,
    "required_qty_recheck": 15,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:39",
    "end_time": "2025-01-01 09:00:00",
    "operator_id": "06105"
  },
  {
    "step_log_id": 40,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "5_1",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_LIMIT_UP_DOWN",
    "order_no": "2y0009",
    "order_side": "B",
    "order_price_type": "LMT",
    "order_price": "(自動匯入)",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:40",
    "end_time": "2025-01-01 09:00:10",
    "operator_id": "06105"
  },
  {
    "step_log_id": 41,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "5_2",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_LIMIT_UP_DOWN",
    "order_no": "2y0010",
    "order_side": "B",
    "order_price_type": "LMT",
    "order_price": "(自動匯入)",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:41",
    "end_time": "2025-01-01 09:00:10",
    "operator_id": "06105"
  },
  {
    "step_log_id": 42,
    "run_id": "202512110000003",
    "account_no": "9806487",
    "product": "MTX",
    "month": "202501",
    "strike": 0,
    "strategy_type": "絕對優先策略(漲跌停)",
    "step_seq": "5_3",
    "step_type": "ORDER",
    "step_sub_type": "ORDER_LIMIT_UP_DOWN",
    "order_no": "2y0011",
    "order_side": "B",
    "order_price_type": "LMT",
    "order_price": "(自動匯入)",
    "order_qty": 5,
    "filled_qty": null,
    "required_qty_step": null,
    "required_qty_recheck": null,
    "qty_flag": null,
    "limit_flag": null,
    "message_flag": null,
    "risk_flag": null,
    "result_status": "SUCCESS",
    "start_time": "2025-01-01 09:00:42",
    "end_time": "2025-01-01 09:00:10",
    "operator_id": "06105"
  }
];

const normalizedSampleData = sampleData.map(item => ({
  ...item,
  msg_status: item.result_status === "SUCCESS" ? "S" : "F",
  message_content: `${item.step_sub_type || "SYSTEM"} - ${item.result_status || "UNKNOWN"}`
}));

state.data = window.DATA || normalizedSampleData;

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
    if (!state.showStepSeq999 && String(item.step_seq) === "999") return false;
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
    ["StepSeq999", state.showStepSeq999 ? "" : "Hidden"],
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
                 <span class="detail-label">Order No</span>
                 <span class="detail-value mono">${row.order_no || '-'}</span>
               </div>
               <div class="detail-item">
                 <span class="detail-label">Order Side</span>
                 <span class="detail-value">${row.order_side || '-'}</span>
               </div>
            </div>

            <div class="detail-group">
               <div class="detail-item">
                 <span class="detail-label">Order Price Type</span>
                 <span class="detail-value">${row.order_price_type || '-'}</span>
               </div>
               <div class="detail-item">
                 <span class="detail-label">Required Qty Step</span>
                 <span class="detail-value mono">${formatNum(row.required_qty_step)}</span>
               </div>
            </div>

            <div class="detail-group">
               <div class="detail-item">
                 <span class="detail-label">Required Qty Recheck</span>
                 <span class="detail-value mono">${formatNum(row.required_qty_recheck)}</span>
               </div>
               <div class="detail-item">
                 <span class="detail-label">Qty Flag</span>
                 <span class="detail-value">${row.qty_flag || '-'}</span>
               </div>
            </div>

            <div class="detail-group">
               <div class="detail-item">
                 <span class="detail-label">Limit Flag</span>
                 <span class="detail-value">${row.limit_flag || '-'}</span>
               </div>
               <div class="detail-item">
                 <span class="detail-label">Message Flag</span>
                 <span class="detail-value">${row.message_flag || '-'}</span>
               </div>
            </div>

            <div class="detail-group">
               <div class="detail-item">
                 <span class="detail-label">Risk Flag</span>
                 <span class="detail-value">${row.risk_flag || '-'}</span>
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
bind("toggleStep999Btn", "click", () => {
  state.showStepSeq999 = !state.showStepSeq999;
  updateStepSeqToggle();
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

function updateStepSeqToggle() {
  const btn = $("toggleStep999Btn");
  if (!btn) return;
  btn.innerHTML = state.showStepSeq999
    ? '<i class="ri-eye-off-line"></i> 隱藏 999 步驟'
    : '<i class="ri-eye-line"></i> 顯示 999 步驟';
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
updateStepSeqToggle();
