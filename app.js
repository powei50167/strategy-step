/**********************
 * 工具函式（防呆）
 **********************/
const $ = id => document.getElementById(id);
const bind = (id, evt, fn) => {
  const el = $(id);
  if (el) el.addEventListener(evt, fn);
};

/**********************
 * 狀態
 **********************/
const state = {
  data: [],
  filtered: [],
  page: 1,
  pageSize: 20,
  sortKey: "start_time",
  sortDir: "desc"
};

/**********************
 * 假資料（實務可換 API）
 **********************/
state.data = window.DATA || [{"step_log_id": 1, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_MESSAGE_STATE", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": "Y", "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 2, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_RISK_STATE", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": "直接執行", "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 3, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 5.0, "required_qty_recheck": 5.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 4, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_LIMIT_UP_DOWN", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": "N", "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 5, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 1, "step_type": "CANCEL", "step_sub_type": "DELETE_NON_REVERSE", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 6, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 2, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 7, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 3, "step_type": "ORDER", "step_sub_type": "ORDER_L5_ROD", "order_no": "2y0001", "order_side": "B", "order_price_type": "LMT", "order_price": 10500, "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:01", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 8, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 4, "step_type": "WAIT", "step_sub_type": "WAIT_2S", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:02", "end_time": "2025-01-01 09:00:04", "operator_id": "6105"}, {"step_log_id": 9, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 5, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:04", "end_time": "2025-01-01 09:00:05", "operator_id": "6105"}, {"step_log_id": 10, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 3.0, "required_qty_recheck": 3.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 11, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 6, "step_type": "ORDER", "step_sub_type": "ORDER_L5_ROD", "order_no": "2y0002", "order_side": "B", "order_price_type": "LMT", "order_price": 10520, "order_qty": 3.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:05", "end_time": "2025-01-01 09:00:05", "operator_id": "6105"}, {"step_log_id": 12, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 7, "step_type": "WAIT", "step_sub_type": "WAIT_2S", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:06", "end_time": "2025-01-01 09:00:08", "operator_id": "6105"}, {"step_log_id": 13, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 8, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 14, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 2.0, "required_qty_recheck": 2.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 15, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 9, "step_type": "ORDER", "step_sub_type": "ORDER_RANGE_MKT", "order_no": "2y0003", "order_side": "B", "order_price_type": "E", "order_price": "E", "order_qty": 2.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:08", "end_time": "2025-01-01 09:00:09", "operator_id": "6105"}, {"step_log_id": 17, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 10, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 16, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 1.0, "required_qty_recheck": 1.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 18, "run_id": "202512110000001", "account_no": "9819940", "product": "TX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 11, "step_type": "ORDER", "step_sub_type": "ORDER_MKT", "order_no": null, "order_side": " ", "order_price_type": "MKT", "order_price": "MKT", "order_qty": 1.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:09", "end_time": "2025-01-01 09:00:10", "operator_id": "6105"}, {"step_log_id": 19, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_MESSAGE_STATE", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": "Y", "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 20, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_RISK_STATE", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": "直接執行", "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 21, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 5.0, "required_qty_recheck": 5.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 22, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_LIMIT_UP_DOWN", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": "Y", "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 23, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 1, "step_type": "CANCEL", "step_sub_type": "DELETE_NON_REVERSE", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 24, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 2, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 25, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 3, "step_type": "ORDER", "step_sub_type": "ORDER_RANGE_MKT", "order_no": "2y0004", "order_side": "B", "order_price_type": "E", "order_price": "E", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:08", "end_time": "2025-01-01 09:00:09", "operator_id": "6105"}, {"step_log_id": 26, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 4, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 27, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 5.0, "required_qty_recheck": 5.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 28, "run_id": "202512110000002", "account_no": "9819940", "product": "TE", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 5, "step_type": "ORDER", "step_sub_type": "ORDER_LIMIT_UP_DOWN", "order_no": "2y0005", "order_side": "B", "order_price_type": "LMT", "order_price": "(自動匯入)", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:09", "end_time": "2025-01-01 09:00:10", "operator_id": "6105"}, {"step_log_id": 29, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_MESSAGE_STATE", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": "Y", "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 30, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_RISK_STATE", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": "直接執行", "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 31, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 15.0, "required_qty_recheck": 15.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 32, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "策略一", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_LIMIT_UP_DOWN", "order_no": null, "order_side": null, "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": "Y", "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 33, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 1, "step_type": "CANCEL", "step_sub_type": "DELETE_NON_REVERSE", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 34, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 2, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 35, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": "3_1", "step_type": "ORDER", "step_sub_type": "ORDER_RANGE_MKT", "order_no": "2y0006", "order_side": "B", "order_price_type": "E", "order_price": "E", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:08", "end_time": "2025-01-01 09:00:09", "operator_id": "6105"}, {"step_log_id": 36, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": "3_2", "step_type": "ORDER", "step_sub_type": "ORDER_RANGE_MKT", "order_no": "2y0007", "order_side": "B", "order_price_type": "E", "order_price": "E", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:08", "end_time": "2025-01-01 09:00:09", "operator_id": "6105"}, {"step_log_id": 37, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": "3_3", "step_type": "ORDER", "step_sub_type": "ORDER_RANGE_MKT", "order_no": "2y0008", "order_side": "B", "order_price_type": "E", "order_price": "E", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:08", "end_time": "2025-01-01 09:00:09", "operator_id": "6105"}, {"step_log_id": 38, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 4, "step_type": "INQUIRY", "step_sub_type": "INQUIRY", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:01", "operator_id": "6105"}, {"step_log_id": 39, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": 999, "step_type": "CHECK", "step_sub_type": "CHECK_QTY_MATCH", "order_no": null, "order_side": " ", "order_price_type": null, "order_price": null, "order_qty": NaN, "filled_qty": null, "required_qty_step": 15.0, "required_qty_recheck": 15.0, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:00", "end_time": "2025-01-01 09:00:00", "operator_id": "6105"}, {"step_log_id": 40, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": "5_1", "step_type": "ORDER", "step_sub_type": "ORDER_LIMIT_UP_DOWN", "order_no": "2y0009", "order_side": "B", "order_price_type": "LMT", "order_price": "(自動匯入)", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:09", "end_time": "2025-01-01 09:00:10", "operator_id": "6105"}, {"step_log_id": 41, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": "5_2", "step_type": "ORDER", "step_sub_type": "ORDER_LIMIT_UP_DOWN", "order_no": "2y0010", "order_side": "B", "order_price_type": "LMT", "order_price": "(自動匯入)", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:09", "end_time": "2025-01-01 09:00:10", "operator_id": "6105"}, {"step_log_id": 42, "run_id": "202512110000003", "account_no": "9806487", "product": "MTX", "month": "202501", "strike": "0", "strategy_type": "絕對優先策略(漲跌停)", "step_seq": "5_3", "step_type": "ORDER", "step_sub_type": "ORDER_LIMIT_UP_DOWN", "order_no": "2y0011", "order_side": "B", "order_price_type": "LMT", "order_price": "(自動匯入)", "order_qty": 5.0, "filled_qty": null, "required_qty_step": NaN, "required_qty_recheck": NaN, "qty_flag": null, "limit_flag": null, "message_flag": null, "risk_flag": null, "result_status": "SUCCESS", "start_time": "2025-01-01 09:00:09", "end_time": "2025-01-01 09:00:10", "operator_id": "6105"}];

/**********************
 * 初始化 Select
 **********************/
const uniq = arr => [...new Set(arr.filter(v => v))];

function fillSelect(id, values){
  const el = $(id);
  if(!el) return;
  el.innerHTML =
    `<option value="">全部</option>` +
    values.map(v => `<option>${v}</option>`).join("");
}

function initFilters(){
  fillSelect("strategy_type", uniq(state.data.map(r=>r.strategy_type)));
  fillSelect("step_type", uniq(state.data.map(r=>r.step_type)));
  fillSelect("step_sub_type", uniq(state.data.map(r=>r.step_sub_type)));
  fillSelect("result_status", uniq(state.data.map(r=>r.result_status)));
}

/**********************
 * 篩選
 **********************/
function applyFilters(){
  const strategy = $("strategy_type")?.value || "";
  const stepType = $("step_type")?.value || "";
  const stepSub = $("step_sub_type")?.value || "";
  const result = $("result_status")?.value || "";
  const product = $("product")?.value || "";
  const account = $("account_no")?.value || "";
  const runId = $("run_id")?.value || "";
  const keyword = $("keyword")?.value || "";
  const hideCheckSteps = $("hide_check_steps")?.checked ?? false;

  state.pageSize = parseInt($("page_size")?.value || 20);

  state.filtered = state.data.filter(r=>{
    if(strategy && r.strategy_type!==strategy) return false;
    if(stepType && r.step_type!==stepType) return false;
    if(stepSub && r.step_sub_type!==stepSub) return false;
    if(result && r.result_status!==result) return false;
    if(product && !String(r.product).includes(product)) return false;
    if(account && String(r.account_no)!==account) return false;
    if(runId && String(r.run_id)!==runId) return false;
    if (hideCheckSteps) {
      const isCheckStep = String(r.step_type).toUpperCase() === "CHECK";
      const isHiddenSeq = String(r.step_seq) === "999";
      if (isCheckStep && isHiddenSeq) return false;
    }
    if(keyword){
      const pool = [
        r.strategy_type,
        r.product,
        r.account_no,
        r.run_id,
        r.step_type,
        r.step_sub_type,
        r.order_no
      ].join(" ");
      if(!pool.toLowerCase().includes(keyword.toLowerCase())) return false;
    }
    return true;
  });

  sortData();
  state.page = 1;
  render();
}

/**********************
 * 排序
 **********************/
function sortData(){
  const dir = state.sortDir==="asc"?1:-1;
  state.filtered.sort((a,b)=>{
    const av=a[state.sortKey], bv=b[state.sortKey];
    return String(av||"").localeCompare(String(bv||""))*dir;
  });
  $("sortChip").textContent =
    `${state.sortKey} ${state.sortDir==="asc"?"↑":"↓"}`;
}

/**********************
 * Render
 **********************/
function render(){
  renderTable();
  renderSummary();
  renderActiveFilters();
}

function renderTable(){
  const tb = $("tb");
  if(!tb) return;

  const total = state.filtered.length;
  const totalPages = Math.max(1, Math.ceil(total/state.pageSize));
  state.page = Math.min(state.page,totalPages);

  const start=(state.page-1)*state.pageSize;
  const rows=state.filtered.slice(start,start+state.pageSize);

  $("pageInfo").textContent =
    `${state.page} / ${totalPages}（每頁 ${state.pageSize}）`;

  const formatValue = value => {
    if (value === null || value === undefined || value === "" || Number.isNaN(value)) {
      return "-";
    }
    return value;
  };

  tb.innerHTML = rows.map((r, idx)=>`
    <tr class="mainRow" data-row="${idx}">
      <td class="mono">${r.run_id}</td>
      <td class="mono">${r.account_no}</td>
      <td>${r.product}</td>
      <td>${r.month}</td>
      <td>${r.strategy_type}</td>
      <td>${r.step_seq}</td>
      <td>${r.step_type}</td>
      <td>${r.step_sub_type}</td>
      <td>${renderStatus(r.result_status)}</td>
      <td>${r.start_time}</td>
      <td>${r.operator_id}</td>
      <td>
        <button class="expandBtn" data-target="detail-${idx}" aria-expanded="false">
          <span class="label">展開</span>
          <span class="chevron">▾</span>
        </button>
      </td>
    </tr>
    <tr class="detailRow" id="detail-${idx}">
      <td class="detailCell" colspan="12">
        <div class="detailPanel">
          <div class="detailHeader">委託資訊</div>
          <div class="detailGrid">
            <div class="detailItem">
              <span>委託書號</span>
              <strong class="mono">${formatValue(r.order_no)}</strong>
            </div>
            <div class="detailItem">
              <span>買賣別</span>
              <strong>${formatValue(r.order_side)}</strong>
            </div>
            <div class="detailItem">
              <span>委託別</span>
              <strong>${formatValue(r.order_price_type)}</strong>
            </div>
            <div class="detailItem">
              <span>委託價</span>
              <strong>${formatValue(r.order_price)}</strong>
            </div>
            <div class="detailItem">
              <span>委託口數</span>
              <strong>${formatValue(r.order_qty)}</strong>
            </div>
            <div class="detailItem">
              <span>需委託口數(執行前)</span>
              <strong>${formatValue(r.required_qty_step)}</strong>
            </div>
            <div class="detailItem">
              <span>需委託口數(重查)</span>
              <strong>${formatValue(r.required_qty_recheck)}</strong>
            </div>
            <div class="detailItem">
              <span>漲跌停</span>
              <strong>${formatValue(r.limit_flag)}</strong>
            </div>
            <div class="detailItem">
              <span>簡訊已送達</span>
              <strong>${formatValue(r.message_flag)}</strong>
            </div>
            <div class="detailItem">
              <span>風險類別</span>
              <strong>${formatValue(r.risk_flag)}</strong>
            </div>
          </div>
        </div>
      </td>
    </tr>
  `).join("");
}

function renderStatus(status){
  if(!status) return "-";
  const normalized = String(status).toUpperCase();
  if(normalized === "SUCCESS") return `<span class="statusBadge success">SUCCESS</span>`;
  if(normalized === "FAIL" || normalized === "FAILED") {
    return `<span class="statusBadge fail">${status}</span>`;
  }
  return `<span class="statusBadge warn">${status}</span>`;
}

function renderSummary(){
  const total = state.data.length;
  const filtered = state.filtered.length;
  const success = state.filtered.filter(r=>String(r.result_status).toUpperCase()==="SUCCESS").length;
  const fail = state.filtered.filter(r=>String(r.result_status).toUpperCase()==="FAIL").length;
  const strategies = uniq(state.filtered.map(r=>r.strategy_type)).length;
  const lastUpdated = state.filtered.reduce((latest, item)=>{
    const ts = new Date(item.start_time).getTime();
    return ts > latest ? ts : latest;
  }, 0);
  const successRate = filtered ? Math.round((success / filtered) * 100) : 0;

  if($("totalCount")) $("totalCount").textContent = total.toLocaleString();
  if($("filteredCount")) $("filteredCount").textContent = filtered.toLocaleString();
  if($("successCount")) $("successCount").textContent = success.toLocaleString();
  if($("failCount")) $("failCount").textContent = fail.toLocaleString();
  if($("strategyCount")) $("strategyCount").textContent = strategies.toLocaleString();
  if($("successRate")) $("successRate").textContent = `${successRate}% 成功率`;
  if($("lastUpdated")) {
    $("lastUpdated").textContent = lastUpdated ? new Date(lastUpdated).toLocaleString() : "-";
  }
  if($("filteredHint")) {
    $("filteredHint").textContent = filtered ? "依條件更新" : "目前無符合資料";
  }
}

function renderActiveFilters(){
  const container = $("activeFilters");
  if(!container) return;

  const entries = [
    ["策略類型", $("strategy_type")?.value],
    ["步驟類型", $("step_type")?.value],
    ["步驟子類型", $("step_sub_type")?.value],
    ["結果", $("result_status")?.value],
    ["商品", $("product")?.value],
    ["帳號", $("account_no")?.value],
    ["Run ID", $("run_id")?.value],
    ["顯示設定", $("hide_check_steps")?.checked ? "隱藏999 CHECK步驟" : ""],
    ["關鍵字", $("keyword")?.value]
  ].filter(([, value]) => value);

  if(entries.length === 0){
    container.innerHTML = `<span class="trend">尚未套用任何條件。</span>`;
    return;
  }

  container.innerHTML = entries.map(([label, value])=>`
    <span class="filterTag"><span>${label}</span>${value}</span>
  `).join("");
}

/**********************
 * 事件（全部防呆）
 **********************/
bind("applyBtn","click",applyFilters);
bind("resetBtn","click",()=>location.reload());
bind("prevBtn","click",()=>{state.page--;renderTable();});
bind("nextBtn","click",()=>{state.page++;renderTable();});

const tableBody = $("tb");
if (tableBody) {
  tableBody.addEventListener("click", event => {
    const button = event.target.closest(".expandBtn");
    if (!button) return;
    const targetId = button.dataset.target;
    const detailRow = document.getElementById(targetId);
    if (!detailRow) return;
    const isOpen = detailRow.classList.toggle("is-open");
    button.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    const label = button.querySelector(".label");
    if (label) label.textContent = isOpen ? "收合" : "展開";
  });
}

document.querySelectorAll("thead th[data-k]").forEach(th=>{
  th.addEventListener("click",()=>{
    const k=th.dataset.k;
    state.sortDir =
      state.sortKey===k && state.sortDir==="desc"?"asc":"desc";
    state.sortKey=k;
    sortData();
    renderTable();
  });
});

/**********************
 * 啟動
 **********************/
initFilters();
applyFilters();
