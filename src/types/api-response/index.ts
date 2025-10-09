export * from "./list"
export * from "./login"

export type APIResponse<T = undefined> = {
  statusCode: number;
  message: string;
  description?: string;
  data: T
}