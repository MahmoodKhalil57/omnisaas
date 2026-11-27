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
	return /** @type {LocalizedString} */ (`Projects folder`)
};

export const action_replace = /** @type {(inputs: Action_ReplaceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Replace`)
};

export const action_replace_file = /** @type {(inputs: Action_Replace_FileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Replace a file`)
};

export const action_scan_folder = /** @type {(inputs: Action_Scan_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scan projects folder`)
};

export const home_eyebrow = /** @type {(inputs: Home_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`OmniSaaS`)
};

export const home_heading = /** @type {(inputs: Home_HeadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Your websites`)
};

export const home_subtitle = /** @type {(inputs: Home_SubtitleInputs) => LocalizedString} */ (i) => {
	const projectsPlural = __paraglideRegistry.plural("en", i?.projects, {}, true);
	const filesPlural = __paraglideRegistry.plural("en", i?.files, {}, true);
	if (projectsPlural === "one" && filesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project and ${__paraglideRegistry.icuPound("en", i?.files, {})} site file. A new version goes live as soon as you upload it.`);
	if (projectsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project and ${__paraglideRegistry.icuPound("en", i?.files, {})} site files. A new version goes live as soon as you upload it.`);
	if (filesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects and ${__paraglideRegistry.icuPound("en", i?.files, {})} site file. A new version goes live as soon as you upload it.`);
	return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects and ${__paraglideRegistry.icuPound("en", i?.files, {})} site files. A new version goes live as soon as you upload it.`)
};

export const home_subtitle_no_folder = /** @type {(inputs: Home_Subtitle_No_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Set your projects folder, then scan it to bring your websites in.`)
};

export const tour_replace_1_body = /** @type {(inputs: Tour_Replace_1_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`OmniSaaS changes your sites through GitHub. Connect it once and approve the code it shows.`)
};

export const tour_replace_1_target = /** @type {(inputs: Tour_Replace_1_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub`)
};

export const tour_replace_1_title = /** @type {(inputs: Tour_Replace_1_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Connect GitHub first`)
};

export const tour_replace_2_body = /** @type {(inputs: Tour_Replace_2_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Golden Sea and OmniSaaS are connected through their GitHub repositories.`)
};

export const tour_replace_2_target = /** @type {(inputs: Tour_Replace_2_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Projects`)
};

export const tour_replace_2_title = /** @type {(inputs: Tour_Replace_2_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Every site you own`)
};

export const tour_replace_3_body = /** @type {(inputs: Tour_Replace_3_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Every file you replace shows up here with who changed it. It goes live as soon as it's saved.`)
};

export const tour_replace_3_target = /** @type {(inputs: Tour_Replace_3_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Recently replaced`)
};

export const tour_replace_3_title = /** @type {(inputs: Tour_Replace_3_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Who changed what`)
};

export const tour_replace_4_body = /** @type {(inputs: Tour_Replace_4_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pick a file on any site and upload the new version. A photo can only be replaced by a photo.`)
};

export const tour_replace_4_target = /** @type {(inputs: Tour_Replace_4_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Replace a file`)
};

export const tour_replace_4_title = /** @type {(inputs: Tour_Replace_4_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Your turn`)
};

export const tour_replace_summary = /** @type {(inputs: Tour_Replace_SummaryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A new version of a photo goes live as soon as it is uploaded, and the history shows who changed what.`)
};

export const tour_replace_title = /** @type {(inputs: Tour_Replace_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Swap a photo on your site`)
};