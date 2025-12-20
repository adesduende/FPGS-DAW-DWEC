/**
 * Display a container
 * @param {HTMLDivElement} container
 */
function deployContainer(container) {
	container.setAttribute("deployed", "");
	const deploybody = container.querySelector(".deploy-body");
	deploybody.classList.remove("none");
	document.dispatchEvent(
		new CustomEvent("config-change", {
			bubbles: true,
			detail: { key: "formState", value: "deploy" },
		})
	);
}
/**
 * Hide a container
 * @param {HTMLDivElement} container
 */
function unDeployContainer(container) {
	container.removeAttribute("deployed");
	const deploybody = container.querySelector(".deploy-body");
	deploybody.classList.add("none");
	document.dispatchEvent(
		new CustomEvent("config-change", {
			bubbles: true,
			detail: { key: "formState", value: "undeploy" },
		})
	);
}
/**
 * Toggle between deploy or hide a container
 * @param {HTMLDivElement} container - Container that contain the deploy-body class to toggle
 */
export function toggleContainer(container) {
	if (container.getAttribute("deployed") != null) unDeployContainer(container);
	else deployContainer(container);
}
/**
 * Return the config of the state of the page
 * @returns {JSON} Object that contain the config of state
 */
export function loadConfigFromLocalStorage() {
	return JSON.parse(localStorage.getItem("config"));
}

/**
 * Save the config to local storage
 * @param {*} key - Key of the parameter to save
 * @param {*} value - Value of the paramaeter to save
 */
export function saveConfigToLocalStorage(key, value) {
	let config = JSON.parse(localStorage.getItem("config"))??{};
	config[key] = value;
	localStorage.setItem("config", JSON.stringify(config));
}
