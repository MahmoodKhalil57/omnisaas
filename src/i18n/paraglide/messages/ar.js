/* eslint-disable */
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Action_Projects_FolderInputs */
/** @typedef {{}} Action_ReplaceInputs */
/** @typedef {{}} Action_Replace_FileInputs */
/** @typedef {{}} Action_Scan_FolderInputs */
/** @typedef {{}} Home_EyebrowInputs */
/** @typedef {{}} Home_HeadingInputs */
/** @typedef {{ projects: NonNullable<unknown>, files: NonNullable<unknown> }} Home_SubtitleInputs */
/** @typedef {{}} Home_Subtitle_No_FolderInputs */
/** @typedef {{}} Tour_Replace_1_BodyInputs */
/** @typedef {{}} Tour_Replace_1_TargetInputs */
/** @typedef {{}} Tour_Replace_1_TitleInputs */
/** @typedef {{}} Tour_Replace_2_BodyInputs */
/** @typedef {{}} Tour_Replace_2_TargetInputs */
/** @typedef {{}} Tour_Replace_2_TitleInputs */
/** @typedef {{}} Tour_Replace_3_BodyInputs */
/** @typedef {{}} Tour_Replace_3_TargetInputs */
/** @typedef {{}} Tour_Replace_3_TitleInputs */
/** @typedef {{}} Tour_Replace_4_BodyInputs */
/** @typedef {{}} Tour_Replace_4_TargetInputs */
/** @typedef {{}} Tour_Replace_4_TitleInputs */
/** @typedef {{}} Tour_Replace_SummaryInputs */
/** @typedef {{}} Tour_Replace_TitleInputs */
import * as __paraglideRegistry from "../registry.js"


export const action_projects_folder = /** @type {(inputs: Action_Projects_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`مجلد المشاريع`)
};

export const action_replace = /** @type {(inputs: Action_ReplaceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`استبدال`)
};

export const action_replace_file = /** @type {(inputs: Action_Replace_FileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`استبدال ملف`)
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
	if (projectsPlural === "one" && filesPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد وملف موقع واحد. تُنشر النسخة الجديدة فور رفعها.`);
	if (projectsPlural === "one") return /** @type {LocalizedString} */ (`مشروع واحد و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع. تُنشر النسخة الجديدة فور رفعها.`);
	if (filesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع وملف موقع واحد. تُنشر النسخة الجديدة فور رفعها.`);
	return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("ar", i?.projects, {})} مشاريع و${__paraglideRegistry.icuPound("ar", i?.files, {})} ملفات موقع. تُنشر النسخة الجديدة فور رفعها.`)
};

export const home_subtitle_no_folder = /** @type {(inputs: Home_Subtitle_No_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`حدّد مجلد مشاريعك، ثم افحصه لإضافة مواقعك.`)
};

export const tour_replace_1_body = /** @type {(inputs: Tour_Replace_1_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`يغيّر OmniSaaS مواقعك عبر GitHub. اربطه مرة واحدة ووافق على الرمز الذي يظهر لك.`)
};

export const tour_replace_1_target = /** @type {(inputs: Tour_Replace_1_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub`)
};

export const tour_replace_1_title = /** @type {(inputs: Tour_Replace_1_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`اربط GitHub أولًا`)
};

export const tour_replace_2_body = /** @type {(inputs: Tour_Replace_2_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Golden Sea وOmniSaaS مربوطان عبر مستودعيهما على GitHub.`)
};

export const tour_replace_2_target = /** @type {(inputs: Tour_Replace_2_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`المشاريع`)
};

export const tour_replace_2_title = /** @type {(inputs: Tour_Replace_2_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`كل موقع تملكه`)
};

export const tour_replace_3_body = /** @type {(inputs: Tour_Replace_3_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`كل ملف تستبدله يظهر هنا مع من غيّره. يُنشر فور حفظه.`)
};

export const tour_replace_3_target = /** @type {(inputs: Tour_Replace_3_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`استُبدل مؤخرًا`)
};

export const tour_replace_3_title = /** @type {(inputs: Tour_Replace_3_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`من غيّر ماذا`)
};

export const tour_replace_4_body = /** @type {(inputs: Tour_Replace_4_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`اختر ملفًا على أي موقع وارفع النسخة الجديدة. لا تُستبدل الصورة إلا بصورة.`)
};

export const tour_replace_4_target = /** @type {(inputs: Tour_Replace_4_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`استبدال ملف`)
};

export const tour_replace_4_title = /** @type {(inputs: Tour_Replace_4_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`دورك الآن`)
};

export const tour_replace_summary = /** @type {(inputs: Tour_Replace_SummaryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`تُنشر النسخة الجديدة من الصورة فور رفعها، ويُظهر السجل من غيّر ماذا.`)
};

export const tour_replace_title = /** @type {(inputs: Tour_Replace_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`بدّل صورة على موقعك`)
};