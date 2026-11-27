type __ParaglideMessageMetadata<Inputs, Options, Markup extends import("../runtime.js").MessageMarkupSchema> = import("../runtime.js").MessageMetadata<Inputs, Options, Markup>;
/**
* | output |
* | --- |
* | "Projects folder" |
*
*/
export const action_projects_folder: ((inputs?: Action_Projects_FolderInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Action_Projects_FolderInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Replace" |
*
*/
export const action_replace: ((inputs?: Action_ReplaceInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Action_ReplaceInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Replace a file" |
*
*/
export const action_replace_file: ((inputs?: Action_Replace_FileInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Action_Replace_FileInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Scan projects folder" |
*
*/
export const action_scan_folder: ((inputs?: Action_Scan_FolderInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Action_Scan_FolderInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "OmniSaaS" |
*
*/
export const home_eyebrow: ((inputs?: Home_EyebrowInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Home_EyebrowInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Your websites" |
*
*/
export const home_heading: ((inputs?: Home_HeadingInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Home_HeadingInputs, { locale?: "en" | "ar" }, {}>;
/**
* | projectsPlural | filesPlural | output |
* | --- | --- | --- |
* | "one" | "one" | "{projects} project and {files} site file. A new version goes live as soon as you upload it." |
* | * | "one" | "{projects} projects and {files} site file. A new version goes live as soon as you upload it." |
* | "one" | * | "{projects} project and {files} site files. A new version goes live as soon as you upload it." |
* | * | * | "{projects} projects and {files} site files. A new version goes live as soon as you upload it." |
*
*/
export const home_subtitle: ((inputs: Home_SubtitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Home_SubtitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Set your projects folder, then scan it to bring your websites in." |
*
*/
export const home_subtitle_no_folder: ((inputs?: Home_Subtitle_No_FolderInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Home_Subtitle_No_FolderInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "OmniSaaS changes your sites through GitHub. Connect it once and approve the code it shows." |
*
*/
export const tour_replace_1_body: ((inputs?: Tour_Replace_1_BodyInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_1_BodyInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "GitHub" |
*
*/
export const tour_replace_1_target: ((inputs?: Tour_Replace_1_TargetInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_1_TargetInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Connect GitHub first" |
*
*/
export const tour_replace_1_title: ((inputs?: Tour_Replace_1_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_1_TitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Golden Sea and OmniSaaS are connected through their GitHub repositories." |
*
*/
export const tour_replace_2_body: ((inputs?: Tour_Replace_2_BodyInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_2_BodyInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Projects" |
*
*/
export const tour_replace_2_target: ((inputs?: Tour_Replace_2_TargetInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_2_TargetInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Every site you own" |
*
*/
export const tour_replace_2_title: ((inputs?: Tour_Replace_2_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_2_TitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Every file you replace shows up here with who changed it. It goes live as soon as it's saved." |
*
*/
export const tour_replace_3_body: ((inputs?: Tour_Replace_3_BodyInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_3_BodyInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Recently replaced" |
*
*/
export const tour_replace_3_target: ((inputs?: Tour_Replace_3_TargetInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_3_TargetInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Who changed what" |
*
*/
export const tour_replace_3_title: ((inputs?: Tour_Replace_3_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_3_TitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Pick a file on any site and upload the new version. A photo can only be replaced by a photo." |
*
*/
export const tour_replace_4_body: ((inputs?: Tour_Replace_4_BodyInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_4_BodyInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Replace a file" |
*
*/
export const tour_replace_4_target: ((inputs?: Tour_Replace_4_TargetInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_4_TargetInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Your turn" |
*
*/
export const tour_replace_4_title: ((inputs?: Tour_Replace_4_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_4_TitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "A new version of a photo goes live as soon as it is uploaded, and the history shows who changed what." |
*
*/
export const tour_replace_summary: ((inputs?: Tour_Replace_SummaryInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_SummaryInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Swap a photo on your site" |
*
*/
export const tour_replace_title: ((inputs?: Tour_Replace_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Replace_TitleInputs, { locale?: "en" | "ar" }, {}>;
export type LocalizedString = import("../runtime.js").LocalizedString;
export type Action_Projects_FolderInputs = {};
export type Action_ReplaceInputs = {};
export type Action_Replace_FileInputs = {};
export type Action_Scan_FolderInputs = {};
export type Home_EyebrowInputs = {};
export type Home_HeadingInputs = {};
export type Home_SubtitleInputs = { projects: NonNullable<unknown>, files: NonNullable<unknown> };
export type Home_Subtitle_No_FolderInputs = {};
export type Tour_Replace_1_BodyInputs = {};
export type Tour_Replace_1_TargetInputs = {};
export type Tour_Replace_1_TitleInputs = {};
export type Tour_Replace_2_BodyInputs = {};
export type Tour_Replace_2_TargetInputs = {};
export type Tour_Replace_2_TitleInputs = {};
export type Tour_Replace_3_BodyInputs = {};
export type Tour_Replace_3_TargetInputs = {};
export type Tour_Replace_3_TitleInputs = {};
export type Tour_Replace_4_BodyInputs = {};
export type Tour_Replace_4_TargetInputs = {};
export type Tour_Replace_4_TitleInputs = {};
export type Tour_Replace_SummaryInputs = {};
export type Tour_Replace_TitleInputs = {};
export {};
