export interface ConfigData {
  id: number;
  tc_post_delay: number;
  tc_comment_delay: number;
  tc_attendance_reward_daily: number;
  tc_attendance_reward_monthly: number;
  tc_attendance_on_off: number; // 1 = on, 0 = off
  tc_attendance_reward_weekly: number;
  tc_default_signup_level: number;
  tc_user_group: string;
  tc_post_daterange: number;
  tc_comment_daterange: number;
  tc_logs_daterange: number;
  tc_homepage_title: string;
  tc_display_nickname: number; // 1 = display, 0 = not
  tc_edit_nickname: number; // 1 = allowed, 0 = not
  tc_blocked_ip: string; // comma-separated list of IPs or CIDRs
  tc_image_upload_extension: string; // comma-separated list (jpg,png,gif)
  tc_video_upload_extension: string; // comma-separated list (mp4,webm,…)
  tc_recent_post_size: number;
  tc_mobile_recent_post_size: number;
  tc_recent_comment_size: number;
  tc_mobile_recent_comment_size: number;
}