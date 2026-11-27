/* eslint-disable */
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Action_Projects_FolderInputs */
/** @typedef {{}} Action_Scan_FolderInputs */
/** @typedef {{}} Home_EyebrowInputs */
/** @typedef {{}} Home_HeadingInputs */
/** @typedef {{ projects: NonNullable<unknown>, files: NonNullable<unknown>, messages: NonNullable<unknown>, tests: NonNullable<unknown> }} Home_SubtitleInputs */
/** @typedef {{}} Home_Subtitle_No_FolderInputs */
/** @typedef {{}} Tour_Projects_1_BodyInputs */
/** @typedef {{}} Tour_Projects_1_TargetInputs */
/** @typedef {{}} Tour_Projects_1_TitleInputs */
/** @typedef {{}} Tour_Projects_2_BodyInputs */
/** @typedef {{}} Tour_Projects_2_TargetInputs */
/** @typedef {{}} Tour_Projects_2_TitleInputs */
/** @typedef {{}} Tour_Projects_3_BodyInputs */
/** @typedef {{}} Tour_Projects_3_TargetInputs */
/** @typedef {{}} Tour_Projects_3_TitleInputs */
/** @typedef {{}} Tour_Projects_SummaryInputs */
/** @typedef {{}} Tour_Projects_TitleInputs */
import * as __paraglideRegistry from "../registry.js"


export const action_projects_folder = /** @type {(inputs: Action_Projects_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`مجلد المشاريع`)
};

export const action_scan_folder = /** @type {(inputs: Action_Scan_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`فحص مجلد المشاريع`)
};

export const home_eyebrow = /** @type {(inputs: Home_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`OmniSaaS`)
};

export const home_heading = /** @type {(inputs: Home_HeadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`مواقعك`)
};

export const home_subtitle = /** @type {(inputs: Home_SubtitleInputs) => LocalizedString} */ (i) => {
	const projectsPlural = __paraglideRegistry.plural("ar", i?.projects, {}, true);
	const filesPlural = __paraglideRegistry.plural("ar", i?.files, {}, true);
	const messagesPlural = __paraglideRegistry.plural("ar", i?.messages, {}, true);
	const testsPlural = __paraglideRegistry.plural("ar", i?.tests, {}, true);
	if (projectsPlural === "one" && filesPlural === "one" && messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، وملف موقع واحد، ورسالة واحدة، واختبار Gherkin واحد.`);
	if (projectsPlural === "one" && filesPlural === "one" && messagesPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، وملف موقع واحد، ورسالة واحدة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`);
	if (projectsPlural === "one" && filesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، وملف موقع واحد، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، واختبار Gherkin واحد.`);
	if (projectsPlural === "one" && filesPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، وملف موقع واحد، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`);
	if (projectsPlural === "one" && messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، ورسالة واحدة، واختبار Gherkin واحد.`);
	if (projectsPlural === "one" && messagesPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، ورسالة واحدة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`);
	if (projectsPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، واختبار Gherkin واحد.`);
	if (projectsPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`);
	if (filesPlural === "one" && messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، وملف موقع واحد، ورسالة واحدة، واختبار Gherkin واحد.`);
	if (filesPlural === "one" && messagesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، وملف موقع واحد، ورسالة واحدة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`);
	if (filesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، وملف موقع واحد، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، واختبار Gherkin واحد.`);
	if (filesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، وملف موقع واحد، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`);
	if (messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، ورسالة واحدة، واختبار Gherkin واحد.`);
	if (messagesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، ورسالة واحدة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`);
	if (testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، واختبار Gherkin واحد.`);
	return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع، و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع، و${__paraglideRegistry.icuPound("ar", i?.messages, {})} رسالة، و${__paraglideRegistry.icuPound("ar", i?.tests, {})} اختبار Gherkin.`)
};

export const home_subtitle_no_folder = /** @type {(inputs: Home_Subtitle_No_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`حدّد مجلد مشاريعك، ثم افحصه لإضافة مواقعك.`)
};

export const tour_projects_1_body = /** @type {(inputs: Tour_Projects_1_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`يعمل OmniSaaS مع مواقعك عبر GitHub. اربطه مرة واحدة ووافق على الرمز الذي يظهر لك.`)
};

export const tour_projects_1_target = /** @type {(inputs: Tour_Projects_1_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub`)
};

export const tour_projects_1_title = /** @type {(inputs: Tour_Projects_1_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`اربط GitHub أولًا`)
};

export const tour_projects_2_body = /** @type {(inputs: Tour_Projects_2_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`يظهر هنا كل موقع في مجلد مشاريعك، مربوطًا بمستودعه على GitHub.`)
};

export const tour_projects_2_target = /** @type {(inputs: Tour_Projects_2_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`المشاريع`)
};

export const tour_projects_2_title = /** @type {(inputs: Tour_Projects_2_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`كل موقع تملكه`)
};

export const tour_projects_3_body = /** @type {(inputs: Tour_Projects_3_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`افحص مرة أخرى كلما أضفت مشروعًا أو عدّلت ملفاته أو نصوصه أو اختباراته على هذا الكمبيوتر.`)
};

export const tour_projects_3_target = /** @type {(inputs: Tour_Projects_3_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`فحص مجلد المشاريع`)
};

export const tour_projects_3_title = /** @type {(inputs: Tour_Projects_3_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`أضف ما تغيّر`)
};

export const tour_projects_summary = /** @type {(inputs: Tour_Projects_SummaryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`يقرأ OmniSaaS مجلد مشاريعك ويعرض ملفات كل موقع ونصوص واجهته واختبارات Gherkin وجولاته.`)
};

export const tour_projects_title = /** @type {(inputs: Tour_Projects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`مشاريعك في مكان واحد`)
};