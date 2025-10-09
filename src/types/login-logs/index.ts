export interface UserLoginLog {
  id: number;
  tu_id: number;
  tull_browser: string;
  tull_os: string;
  tull_device: string;
  tull_time: string; // HH:mm:ss format
  tull_day_of_week: string; // e.g. "Wednesday"
  tull_day: string; // "01" - could also be number
  tull_month: string; // "10" - could also be number
  tull_year: string; // "2025" - could also be number
  tull_datetime: string; // ISO datetime string, can be Date if parsed
  tull_ip: string;
  tu_group: string; // e.g. "A"
  tu_username: string;
  tu_nickname: string;
  tu_real_name: string;
  tu_email: string;
  tu_level: number;
  tl_level_name: string; // e.g. "Silver"
}

export interface LoginLogSummary {
  "total_logs": number;
  "unique_users": number;
  "logs_last_24h": number;
}