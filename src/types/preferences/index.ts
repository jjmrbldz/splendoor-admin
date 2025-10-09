import { ConfigData } from "../config";

// interface SpareFieldItem {
//   /** TextInput */
//   title: string;
//   /** TextInput */
//   value: string
// }

// export interface PreferenceFormData {
//   homePageTitle: string;
//   topManager: string;
//   adminEmail: string;
//   adminEmailName: string;
//   isUsePoints: boolean;
//   loginPoints: number;
//   noteDeductionPoints: number;
//   /** NumberInput */
//   displayNameCharLimit: number;
//   /** NumberInput (days) */
//   editNicknameDayLimit: number;
//   /** NumberInput (days) */
//   editInfoDisclosureDayLimt: number;
//   /** NumberInput (days) */
//   deleteRecentPostAfter: number;
//   /** NumberInput (days) */
//   deleteNoteAfter: number;
//   /** NumberInput (days) */
//   deleteConnectionLogAfter: number;
//   /** NumberInput (days) */
//   deletePopularSearchAfter: number;
//   /** NumberInput (minutes) */
//   getCurrentUsersInterval: number;
//   /** NumberInput */
//   recentPostPageSize: number;
//   /** NumberInput */
//   defaultPageSize: number;
//   /** NumberInput */
//   defaultMobilePageSize: number;
//   /** NumberInput */
//   defaultPageCount: number;
//   /** NumberInput */
//   defaultMobilePageCount: number;
//   /** Selectbox (use skinOptions) */
//   recentPostSkin: string;
//   /** Selectbox (use skinOptions) */
//   recentPostMobileSkin: string;
//   /** Selectbox (use skinOptions) */
//   searchSkin: string;
//   /** Selectbox (use skinOptions) */
//   searchMobileSkin: string;
//   /** Selectbox (use skinOptions) */
//   connectedUserSkin: string;
//   /** Selectbox (use skinOptions) */
//   connectedUserMobileSkin: string;
//   /** Selectbox (use skinOptions) */
//   faqSkin: string;
//   /** Selectbox (use skinOptions) */
//   faqMobileSkin: string;
//   /** Selectbox (use editorOptions) */
//   textEditor: string;
//   /** Selectbox (use captchaOptions) */
//   captcha: string;
//   /** PasswordInput */
//   googleReCaptchaSiteKey: string;
//   /** PasswordInput */
//   googleReCaptchaSecretKey: string;
//   /** Checkbox */
//   logCopyMove: boolean;
//   /** NumberInput (days) */
//   pointExpiration: number;
//   /** Textarea */
//   accessibleIP: string;
//   /** Textarea */
//   blockedIP: string;
//   /** Textarea */
//   visitorAnalysisScript: string;
//   /** Textarea */
//   addtionalMetaTags: string;
//   /** PasswrdInput */
//   naverSyndicationLinkKey: string;
//   /** Textarea */
//   naverSyndicationBoardExcluded: string;
//   /** NumberInput */
//   charSpacing: number;
//   /** Selectbox */
//   newWindowLink: string;
//   /** NumberInput */
//   readingPoints: number;
//   /** NumberInput */
//   writingPoints: number;
//   /** NumberInput */
//   commentWritePoints: number;
//   /** NumberInput */
//   downloadPoints: number;
//   /** NumberInput */
//   searchUnit: number;
//   /** TextInput */
//   imgUploadExtension: string;
//   /** TextInput */
//   flashUploadExtension: string;
//   /** TextInput */
//   videoUploadExtension: string;
//   /** Textarea */
//   wordFiltering: string;
//   /** Radio */
//   shortAddress: string;
//   /** TextArea */
//   nginxConfig: string;
//   /** Checkbox */
//   useMailSending: boolean;
//   /** Checkbox */
//   useMailAuth: boolean;
//   /** Checkbox */
//   useMailForm: boolean;
//   /** Checkbox */
//   sendMailTopManager: boolean;
//   /** Checkbox */
//   sendMailGroupManager: boolean;
//   /** Checkbox */
//   sendMailBoardManager: boolean;
//   /** Checkbox */
//   sendMailAuthor: boolean;
//   /** Checkbox */
//   sendMailCommenter: boolean;
//   /** Checkbox */
//   sendMailSubsTopManager: boolean;
//   /** Checkbox */
//   sendMailSubsMembers: boolean;
//   /** Checkbox */
//   sendMailVoteTopManager: boolean;
//   /** Textarea */
//   additionalLayoutSettings: string;
//   /** 10 items of title and value strings */
//   spareFields: SpareFieldItem[];
// }

export type PreferenceFormData = ConfigData