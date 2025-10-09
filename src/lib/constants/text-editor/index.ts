import { TProp } from "@/types";

export const fontFamilies = (t: TProp) => ([
  {label: t('Dotum'),value: '돋움,Dotum'}, 
  {label: t('Dotum Font'),value: '돋움체,DotumChe,AppleGothic'}, 
  {label: t('Gulim'),value: '굴림,Gulim'}, 
  {label: t('Gulim Font'),value: '굴림체,GulimChe'}, 
  {label: t('Batang'),value: '바탕,Batang,AppleMyungjo'}, 
  {label: t('Batang Font'),value: '바탕체,BatangChe'}, 
  {label: t('Palace'),value: '궁서,Gungsuh,GungSeo'}, 
  {label: t('Arial'),value: 'Arial'}, 
  {label: t('Georgia'),value: 'Georgia'}, 
  {label: t('Times New Roman'),value: 'Times New Roman'}, 
  {label: t('Courier New'),value: 'Courier New'}, 
  {label: t('Verdana'),value: 'Verdana'}
]);

export const fontSizes = ['7pt', '8pt', '9pt', '10pt', '11pt', '12pt', '14pt', '16pt', '18pt', '24pt', '32pt', '36pt'];
