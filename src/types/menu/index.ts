
export interface MenuData {
  id: number;
  parentID: number;
  menu: string;
  link: string;
  newTab: boolean;
  order: number;
  pcEnabled: boolean;
  mobileEnabled: boolean;
  children?: MenuData[];
}