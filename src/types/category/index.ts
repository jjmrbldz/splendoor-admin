export interface CategoryData {
  id: number;
  tc_title: string;
  tc_status: number;
  tc_post_pts: number;
  tc_comments_pts: number;
  tc_lucky_comment: number;
  tc_lucky_pts_chance: number;
  tc_lucky_pts: number;
  tc_allowed_user_level: number;
  tc_allowed_user_level_comment: number;
  tc_allowed_view_level: number;
  tc_layout: "grid" | "list" | string; // add more if layouts are known
  tc_homepage_count: number;
  tc_mobile_homepage_count: number;
  tc_singlepage_count: number;
  tc_mobile_singlepage_count: number;
  tc_reg_datetime: string;   // ISO date string
  tc_update_datetime: string; // ISO date string
  order_by: number;
  tc_visibility: "public" | "private" | string; // adjust if enum known
  tc_post_exp: number;
  tc_comment_exp: number;
  tc_value: string;
  tc_title_kor: string;
  tc_title_en: string;
}