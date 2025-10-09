interface SpareFieldItem {
  /** TextInput */
  title: string;
  /** TextInput */
  value: string
}

/**
 * Inquiry Formdata type parameters
 */
export interface InquirySettingsFormData {
  /** TextInput */
  title: string;
  /** TextInput */
  classification: string;
  /** Selectbox */
  skinDirectory: string;
  /** Selectbox */
  mobileSkinDirectory: string;
  /** Checkbox */
  isEmailShow: boolean;
  /** Checkbox */
  isEmailRequired: boolean;
  /** Checkbox */
  isPhoneShow: boolean;
  /** Checkbox */
  isPhoneRequired: boolean;
  /** Selectbox */
  smsNotification: string;
  /** NumberInput */
  smsSender: number;
  /** NumberInput */
  adminPhone: number | null;
  /** TextInput */
  adminEmail: string;
  /** Selectbox */
  useHtmlEditor: string;
  /** NumberInput */
  titleLength: number;
  /** NumberInput */
  mobileTitleLength: number;
  /** NumberInput */
  pageLimit: number;
  /** NumberInput */
  mobilePageLimit: number;
  /** NumberInput */
  imgWidth: number;
  /** NumberInput */
  fileSizeLimit: number;
  /** TextInput */
  topFilePath: string;
  /** TextInput */
  bottomFilePath: string;
  /** RichTextEditor */
  topContent: string;
  /** RichTextEditor */
  bottomContent: string;
  /** RichTextEditor */
  mobileTopContent: string;
  /** RichTextEditor */
  mobileBottomContent: string;
  /** TextInput */
  writingBasics: string;
  /** 5 items of title and value strings */
  spareFields: SpareFieldItem[];
}

