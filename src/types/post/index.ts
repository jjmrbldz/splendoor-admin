export type Post = {
  group: string;
  board: string;
  title: string;
  name: string;
  date: string; // ISO format: YYYY-MM-DD
};

export interface PostData {
  id: number;
  tu_id: number;
  tp_title: string;
  tp_content: string; // serialized Lexical JSON string
  tp_thumbnail: string; // serialized JSON string of string[]
  tp_media: string; // serialized JSON string of string[]
  tp_comment_count: number;
  tp_like_count: number;
  tp_dislike_count: number;
  tp_status: number;
  tp_reg_datetime: string; // ISO date string
  tp_update_datetime: string | null; // nullable ISO date
  tp_view_count: number;
  tc_id: number;
  tu_username: string;
  tu_nickname: string;
  tu_real_name: string;
  tu_email: string;
  tu_level: number;
  tu_status: number;
  tu_group: string;
  category_id: number;
  tc_value: string;
  tc_title_en: string;
  source_table: string;
}