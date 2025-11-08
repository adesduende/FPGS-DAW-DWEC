import {
	GetFormData,
	GetDataFromLocalStorage,
	SaveDataToLocalStorage,
	SetDataTable,
	RestoreFormData,
	FillForm,
} from "./hooks.js";
import { 
	toggleContainer,
	loadConfigFromLocalStorage,
	saveConfigToLocalStorage
} from "./utils.js";

//Declare variables

let config = loadConfigFromLocalStorage();
const schedules = [];
const $scheduleForm = document.querySelector("#schedule-form");
const $scheduleFormObservationInput = $scheduleForm.querySelector(
	"input[name='pacient-observs']"
);
const $scheduleTable = document.querySelector("#schedule-table");
const $scheduleFormSubmit = $scheduleForm.querySelector(
	"input[name='schedule-form-submit']"
);
const $scheduleFormClear = $scheduleForm.querySelector(
	"input[name='schedule-form-clear']"
);
const $scheduleContainerDeployable = document.querySelector(
	"#deployable-container"
);

//Initialize the workflow

//Add listeners
$scheduleFormSubmit.addEventListener("click", (event) => {
	event.preventDefault();
	//Retrieve the data from the form if is valid continue else cancel
	if (!GetFormData($scheduleForm, schedules)) return false;
	//Save the data to the local storage
	SaveDataToLocalStorage(schedules);
	//Add rows to the table
	SetDataTable(schedules, $scheduleTable);
	//Clean the form
	RestoreFormData($scheduleForm);
});
$scheduleFormClear.addEventListener("click", (event) => {
	event.preventDefault();
	//Clean the form
	RestoreFormData($scheduleForm);
});
$scheduleFormObservationInput.addEventListener("input", (event) => {
	const target = event.target;
	const charCounter = target.parentNode.querySelector("#pacient-observs-chars");
	charCounter.innerText = `${target.value.length}/${target.maxLength}`;
});
window.addEventListener("load", (e) => {	
	if(config!=null)
	{
		if (config.formState == "deploy") {
			//Deply the form
			toggleContainer($scheduleContainerDeployable);
		}
	}
	//Revover data from local storage
	GetDataFromLocalStorage(schedules);
	//Add rows to the table
	SetDataTable(schedules, $scheduleTable);
});
window.addEventListener("config-change", (event)=>{
	const detail = event.detail;
	saveConfigToLocalStorage(detail.key, detail.value);
	config = loadConfigFromLocalStorage();
});
document.addEventListener("scheduleremoved", (event) => {
	event.preventDefault();
	SetDataTable(schedules, $scheduleTable);
	SaveDataToLocalStorage(schedules);
});
document.addEventListener("schedule-edit", (event) => {
	event.preventDefault();
	const id = event.detail;
	let schedule = schedules.find((x) => x.id == id);
	FillForm(schedule, $scheduleForm);
	console.log(config.formState);
	if (config.formState == "undeploy") {
		toggleContainer($scheduleContainerDeployable);
	}
});
$scheduleContainerDeployable.querySelector(".deploy-icon").addEventListener("click", (event) => {
	toggleContainer($scheduleContainerDeployable);
});