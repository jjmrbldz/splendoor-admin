export interface CommentData {
  id: number;
  tp_id: string;
  tc_id: number | null;
  tc_content: string;
  tc_level: number;
  tc_reg_datetime: string;  // ISO datetime string
  tc_update_datetime: string | null; // nullable timestamp
  tu_id: number;
  tc_like: number | null;
  tc_dislike: number | null;
  tc_reply_count: number | null;
  tu_username: string;
  tu_nickname: string;
  tu_real_name: string;
  tu_email: string;
  tu_level: number;
  tu_status: number;
  tu_group: string;
  tl_level_name: string;
  category_id: number;
  tc_value: string;
  tc_title_en: string;
  source_table: string; // e.g. "T_COMMENT_FREEBOARD"
}