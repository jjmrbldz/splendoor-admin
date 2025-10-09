export type UserStatusId = number;
export type UserStatusName = "Pending" | "Verified" | "Inactive" | "Withdrawn" | "Blocked";

export interface UserStatus {
  id: UserStatusId;
  name: UserStatusName;
}
