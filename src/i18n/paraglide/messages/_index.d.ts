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
* | projectsPlural | filesPlural | messagesPlural | testsPlural | output |
* | --- | --- | --- | --- | --- |
* | "one" | "one" | "one" | "one" | "{projects} project, {files} site file, {messages} message and {tests} Gherkin test." |
* | * | "one" | "one" | "one" | "{projects} projects, {files} site file, {messages} message and {tests} Gherkin test." |
* | "one" | * | "one" | "one" | "{projects} project, {files} site files, {messages} message and {tests} Gherkin test." |
* | * | * | "one" | "one" | "{projects} projects, {files} site files, {messages} message and {tests} Gherkin test." |
* | "one" | "one" | * | "one" | "{projects} project, {files} site file, {messages} messages and {tests} Gherkin test." |
* | * | "one" | * | "one" | "{projects} projects, {files} site file, {messages} messages and {tests} Gherkin test." |
* | "one" | * | * | "one" | "{projects} project, {files} site files, {messages} messages and {tests} Gherkin test." |
* | * | * | * | "one" | "{projects} projects, {files} site files, {messages} messages and {tests} Gherkin test." |
* | "one" | "one" | "one" | * | "{projects} project, {files} site file, {messages} message and {tests} Gherkin tests." |
* | * | "one" | "one" | * | "{projects} projects, {files} site file, {messages} message and {tests} Gherkin tests." |
* | "one" | * | "one" | * | "{projects} project, {files} site files, {messages} message and {tests} Gherkin tests." |
* | * | * | "one" | * | "{projects} projects, {files} site files, {messages} message and {tests} Gherkin tests." |
* | "one" | "one" | * | * | "{projects} project, {files} site file, {messages} messages and {tests} Gherkin tests." |
* | * | "one" | * | * | "{projects} projects, {files} site file, {messages} messages and {tests} Gherkin tests." |
* | "one" | * | * | * | "{projects} project, {files} site files, {messages} messages and {tests} Gherkin tests." |
* | * | * | * | * | "{projects} projects, {files} site files, {messages} messages and {tests} Gherkin tests." |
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
* | "OmniSaaS works with your sites through GitHub. Connect it once and approve the code it shows." |
*
*/
export const tour_projects_1_body: ((inputs?: Tour_Projects_1_BodyInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_1_BodyInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "GitHub" |
*
*/
export const tour_projects_1_target: ((inputs?: Tour_Projects_1_TargetInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_1_TargetInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Connect GitHub first" |
*
*/
export const tour_projects_1_title: ((inputs?: Tour_Projects_1_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_1_TitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Each website in your projects folder shows up here, linked to its GitHub repository." |
*
*/
export const tour_projects_2_body: ((inputs?: Tour_Projects_2_BodyInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_2_BodyInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Projects" |
*
*/
export const tour_projects_2_target: ((inputs?: Tour_Projects_2_TargetInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_2_TargetInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Every site you own" |
*
*/
export const tour_projects_2_title: ((inputs?: Tour_Projects_2_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_2_TitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Scan again whenever you add a project or edit its files, text or tests on this computer." |
*
*/
export const tour_projects_3_body: ((inputs?: Tour_Projects_3_BodyInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_3_BodyInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Scan projects folder" |
*
*/
export const tour_projects_3_target: ((inputs?: Tour_Projects_3_TargetInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_3_TargetInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Bring in what changed" |
*
*/
export const tour_projects_3_title: ((inputs?: Tour_Projects_3_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_3_TitleInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "OmniSaaS reads your projects folder and shows each website's files, interface text, Gherkin tests and tours." |
*
*/
export const tour_projects_summary: ((inputs?: Tour_Projects_SummaryInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_SummaryInputs, { locale?: "en" | "ar" }, {}>;
/**
* | output |
* | --- |
* | "Your projects in one place" |
*
*/
export const tour_projects_title: ((inputs?: Tour_Projects_TitleInputs, options?: { locale?: "en" | "ar" }) => LocalizedString) & __ParaglideMessageMetadata<Tour_Projects_TitleInputs, { locale?: "en" | "ar" }, {}>;
export type LocalizedString = import("../runtime.js").LocalizedString;
export type Action_Projects_FolderInputs = {};
export type Action_Scan_FolderInputs = {};
export type Home_EyebrowInputs = {};
export type Home_HeadingInputs = {};
export type Home_SubtitleInputs = { projects: NonNullable<unknown>, files: NonNullable<unknown>, messages: NonNullable<unknown>, tests: NonNullable<unknown> };
export type Home_Subtitle_No_FolderInputs = {};
export type Tour_Projects_1_BodyInputs = {};
export type Tour_Projects_1_TargetInputs = {};
export type Tour_Projects_1_TitleInputs = {};
export type Tour_Projects_2_BodyInputs = {};
export type Tour_Projects_2_TargetInputs = {};
export type Tour_Projects_2_TitleInputs = {};
export type Tour_Projects_3_BodyInputs = {};
export type Tour_Projects_3_TargetInputs = {};
export type Tour_Projects_3_TitleInputs = {};
export type Tour_Projects_SummaryInputs = {};
export type Tour_Projects_TitleInputs = {};
export {};
