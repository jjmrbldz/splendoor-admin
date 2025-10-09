export type PointTransaction = {
  memberId: string;
  name: string;
  nickname: string;
  datetime: string; // format: "YYYY-MM-DD HH:mm:ss"
  pointDescription: string;
  points: number;
  totalPoints: number;
};