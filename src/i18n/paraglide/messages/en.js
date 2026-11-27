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
	return /** @type {LocalizedString} */ (`Projects folder`)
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
	const messagesPlural = __paraglideRegistry.plural("en", i?.messages, {}, true);
	const testsPlural = __paraglideRegistry.plural("en", i?.tests, {}, true);
	if (projectsPlural === "one" && filesPlural === "one" && messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	if (projectsPlural === "one" && filesPlural === "one" && messagesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`);
	if (projectsPlural === "one" && filesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	if (projectsPlural === "one" && filesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`);
	if (projectsPlural === "one" && messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	if (projectsPlural === "one" && messagesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`);
	if (projectsPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	if (projectsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} project, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`);
	if (filesPlural === "one" && messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	if (filesPlural === "one" && messagesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`);
	if (filesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	if (filesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site file, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`);
	if (messagesPlural === "one" && testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	if (messagesPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} message and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`);
	if (testsPlural === "one") return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin test.`);
	return /** @type {LocalizedString} */ (`${__paraglideRegistry.icuPound("en", i?.projects, {})} projects, ${__paraglideRegistry.icuPound("en", i?.files, {})} site files, ${__paraglideRegistry.icuPound("en", i?.messages, {})} messages and ${__paraglideRegistry.icuPound("en", i?.tests, {})} Gherkin tests.`)
};

export const home_subtitle_no_folder = /** @type {(inputs: Home_Subtitle_No_FolderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Set your projects folder, then scan it to bring your websites in.`)
};

export const tour_projects_1_body = /** @type {(inputs: Tour_Projects_1_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`OmniSaaS works with your sites through GitHub. Connect it once and approve the code it shows.`)
};

export const tour_projects_1_target = /** @type {(inputs: Tour_Projects_1_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub`)
};

export const tour_projects_1_title = /** @type {(inputs: Tour_Projects_1_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Connect GitHub first`)
};

export const tour_projects_2_body = /** @type {(inputs: Tour_Projects_2_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Each website in your projects folder shows up here, linked to its GitHub repository.`)
};

export const tour_projects_2_target = /** @type {(inputs: Tour_Projects_2_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Projects`)
};

export const tour_projects_2_title = /** @type {(inputs: Tour_Projects_2_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Every site you own`)
};

export const tour_projects_3_body = /** @type {(inputs: Tour_Projects_3_BodyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scan again whenever you add a project or edit its files, text or tests on this computer.`)
};

export const tour_projects_3_target = /** @type {(inputs: Tour_Projects_3_TargetInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scan projects folder`)
};

export const tour_projects_3_title = /** @type {(inputs: Tour_Projects_3_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bring in what changed`)
};

export const tour_projects_summary = /** @type {(inputs: Tour_Projects_SummaryInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`OmniSaaS reads your projects folder and shows each website's files, interface text, Gherkin tests and tours.`)
};

export const tour_projects_title = /** @type {(inputs: Tour_Projects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Your projects in one place`)
};