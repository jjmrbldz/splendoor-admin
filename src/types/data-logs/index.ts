export interface UserBalanceLog {
  id: number;
  tu_id: number;
  tub_type: "add" | "deduct" | string; // extend if there are other known types
  tub_amount: number;
  tub_prev_balance: number;
  tub_after_balance: number;
  tub_note: string | null;
  tub_note2: string | null;
  tub_note3: string | null;
  tub_reg_datetime: string; // ISO datetime string
  tub_reference_table: string;
  tub_reference_id: number;
  tu_group: string;
  tu_username: string;
  tu_nickname: string;
  tu_real_name: string;
  tu_email: string;
  tu_level: number;
  tl_level_name: string;
}

export interface UserExpLog {
  id: number;
  tu_id: number;
  tue_type: "add" | "deduct" | string; // extend with other known types
  tue_exp: number; // can be positive or negative
  tue_prev_exp: number;
  tue_after_exp: number;
  tue_prev_level: number;
  tue_after_level: number;
  tue_note: string | null;
  tue_note2: string | null;
  tue_note3: string | null;
  tue_reg_datetime: string; // ISO datetime
  tue_reference_table: string;
  tue_reference_id: number;
  tu_group: string;
  tu_username: string;
  tu_nickname: string;
  tu_real_name: string;
  tu_email: string;
  tu_level: number;
  tl_level_name: string;
}

export interface UserPointLog {
  id: number;
  tu_id: number;
  tup_type: "add" | "deduct" | string; // extend if there are other possible types
  tup_amount: number; // can be positive or negative
  tup_prev_balance: number;
  tup_after_balance: number;
  tup_note: string | null;
  tup_note2: string | null;
  tup_note3: string | null;
  tup_reg_datetime: string; // ISO datetime
  tup_reference_table: string | number; // in your sample it's 0, but could also be a table name
  tup_reference_id: number;
  tu_group: string;
  tu_username: string;
  tu_nickname: string;
  tu_real_name: string;
  tu_email: string;
  tu_level: number;
  tl_level_name: string;
}