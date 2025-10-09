export interface ContentFormData {
  id: string;
  title: string;
  detail: string;
  mobileContent: string;
  skin: string;
  mobileSkin: string;
  topFilePath: string;
  bottomFilePath: string;
  topImage: File | null;
  bottomImage: File | null;
}