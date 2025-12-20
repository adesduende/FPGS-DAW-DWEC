import Schedule from "./schedule.js";

//Declare events
const scheduleRemoveEvent = new Event("scheduleremoved", {
	bubbles: true,
	cancelable: false,
});

/**
 * Recover the data from the form and save to the array
 * @param {HTMLFormElement} form - Form where recover the data
 * @param {Schedule[]} arrayStore - Array of Schedule where store in memory
 */
export function GetFormData(form, arrayStore) {
	//Recover data
	let $id = form.querySelector("input[name='schedule-id']");
	let $date = form.querySelector("input[name='schedule-date']");
	let $time = form.querySelector("input[name='schedule-time']");
	let $name = form.querySelector("input[name='pacient-name']");
	let $surname = form.querySelector("input[name='pacient-surname']");
	let $dni = form.querySelector("input[name='pacient-dni']");
	let $phone = form.querySelector("input[name='pacient-telephone']");
	let $birth = form.querySelector("input[name='pacient-birth']");
	let $observs = form.querySelector("input[name='pacient-observs']");

	//Delete all content of list errors
	form.querySelectorAll(".list-error").forEach((list) => {
		list.innerHTML = "";
	});

	//Validate the data
	let isValidAllData =
		isValidData($date, "date") &
		isValidData($time, "time") &
		isValidData($name, "text") &
		isValidData($surname, "text") &
		isValidData($dni, "dni") &
		isValidData($phone, "phone") &
		isValidData($birth, "date") &
		isValidData($observs, "text");

	if (!isValidAllData) return false;

	let newSchedule = arrayStore.find((x) => x.id == $id.value);
	if (newSchedule != null) {
		newSchedule.id = $id.value;
		newSchedule.date = $date.value;
		newSchedule.time = $time.value;
		newSchedule.name = $name.value;
		newSchedule.surname = $surname.value;
		newSchedule.dni = $dni.value;
		newSchedule.phone = $phone.value;
		newSchedule.birth = $birth.value;
		newSchedule.observs = $observs.value;
	} else {
		newSchedule = new Schedule(
			null,
			$date.value,
			$time.value,
			$name.value,
			$surname.value,
			$dni.value,
			$phone.value,
			$birth.value,
			$observs.value
		);
		arrayStore.push(newSchedule);
	}
	return true;
}
/**
 * Clear all inputs of the forms except button type
 * @param { HTMLElement } form - The form to restore
 */
export function RestoreFormData(form) {
	let inputs = form.querySelectorAll("input:not(input[type='button'])");

	inputs.forEach((input) => {
		input.value = "";
		//Dispatch event to restore the counter char
		if (input.name === "pacient-observs")
			input.dispatchEvent(new Event("input"));
	});
}
/**
 * Save the data to the local storage
 * @param {Schedule[]} data - Array of Schedules for storage
 */
export function SaveDataToLocalStorage(data) {
	localStorage.setItem("schedules", JSON.stringify(data));
}
/**
 * Retrieve data from local storage
 * @param {Schedule[]} data - Array where storage the result
 */
export function GetDataFromLocalStorage(data) {
	const dataRecovery = JSON.parse(localStorage.getItem("schedules"));
	if (dataRecovery == undefined || dataRecovery == null) data = [];
	else
		dataRecovery.forEach((schedule) => {
			data.push(Schedule.toSchedule(schedule));
		});
}
/**
 * Write the data into the table
 * @param {Schedule[]} data - Array of Schedule
 * @param {HTMLTableElement} table - Table where introduce the data
 */
export function SetDataTable(data, table) {
	const tableBody = table.querySelector("tbody");
	//Clear table
	tableBody.innerHTML = "";
	//Rewrite the table
	if (data.length != 0 && data !== null) {
		data.forEach((schedule, key, dats) => {
			//Write a row per schedule
			const newRow = document.createElement("tr");
			const index = document.createElement("td");
			index.innerText = ++key;
			newRow.appendChild(index);
			Object.keys(schedule).forEach((key) => {
				if (key != "id") {
					const newtd = document.createElement("td");
					newtd.innerText = schedule[key];
					newRow.appendChild(newtd);
				}
			});

			//Create buttons to edit, delete this row and his events
			const buttonsTd = document.createElement("td");
			const deletebutton = document.createElement("input");
			const editbutton = document.createElement("input");
			deletebutton.setAttribute("type", "button");
			editbutton.setAttribute("type", "button");
			deletebutton.setAttribute("id", schedule["id"]);
			editbutton.setAttribute("id", schedule["id"]);
			deletebutton.className = "btn btn-td delete";
			editbutton.className = "btn btn-td edit";
			buttonsTd.appendChild(editbutton);
			buttonsTd.appendChild(deletebutton);
			deletebutton.addEventListener("click", (event) => {
				const id = event.target.id;
				//Remove from list
				const index = data.findIndex((item) => item.id == id);
				if (index !== -1) data.splice(index, 1);
				//Raise an event of change
				document.dispatchEvent(scheduleRemoveEvent);
			});
			editbutton.addEventListener("click", (event) => {
				const id = event.target.id;
				//TODO: send the id to manage this action
				//Raise an event of change
				document.dispatchEvent(
					new CustomEvent("schedule-edit", {
						detail: id,
						bubbles: true,
						cancelable: false,
					})
				);
			});
			newRow.appendChild(buttonsTd);
			//Add the row to the table
			tableBody.appendChild(newRow);
		});
	} else {
		tableBody.innerHTML = `<tr>
				<td colspan="10">Dato Vacio</td>
			</tr>`;
	}
}
/**
 * Validate the data recived in the input value
 * @param {HTMLInputElement} input - Input element that contains the value
 * @param {String} type - Type of element to validate
 * @returns { boolean} - True if is valid else False
 */
function isValidData(input, type) {
	//TODO: Add some errors more
	let listerror = input.parentNode;
	while (listerror.querySelector(".list-error") == null) {
		listerror = listerror.parentNode;
	}

	listerror = listerror.querySelector(".list-error");
	let data = input.value;
	let isValid = true;
	switch (type) {
		case "text":
			if ((data.length <=0 || data == "")&&input.name!=="pacient-observs") {
				input.setCustomValidity(`The field ${input.name} not be empty`);
				addError(listerror, `The field ${input.name} not be empty`);
				isValid = false;
				break;
			}
			break;
		case "dni":
			//TODO: include foreign cases
			//Check length
			if (!(data.length == 9)) {
				input.setCustomValidity("The DNI must have 8 digits 1 letter");
				addError(listerror, "The DNI must have 8 digits 1 letter");
				isValid = false;
				break;
			}
			//Check char
			const chars = "TRWAGMYFPDXBNJZSQVHLCKE";
			const number = data.substring(0, 8);
			const char = chars[number % 23];
			if (!(char == data[8])) {
				input.setCustomValidity("The DNI is incorrect");
				addError(listerror, "The DNI is incorrect");
				isValid = false;
				break;
			}
			break;
		case "date":
			//Must contains this format yyyy-mm-dd
			const dd = data.split("-")[2];
			const mm = data.split("-")[1];
			const yyyy = data.split("-")[0];
			if (
				!(
					new RegExp("\\d\\d").test(dd) &
					new RegExp("\\d\\d").test(mm) &
					new RegExp("\\d\\d\\d\\d").test(yyyy)
				)
			) {
				input.setCustomValidity("The date musn't be empty");
				addError(listerror, "The date musn't be empty");
				isValid = false;
				break;
			}
			//Cant be 0
			if ((dd == 0) | (mm == 0) | (yyyy == 0)) {
				input.setCustomValidity("The date musn't be 0");
				addError(listerror, "The date musn't be 0");
				isValid = false;
				break;
			}
			//TODO: implement another security checks as min max date,...
			break;
		case "time":
			//Must contains this format hh:mm
			const hrs = data.split(":")[0];
			const min = data.split(":")[1];
			if (!(new RegExp("\\d\\d").test(hrs) & new RegExp("\\d\\d").test(min))) {
				input.setCustomValidity("The time musn't be empty");
				addError(listerror, "The time musn't be empty");
				isValid = false;
				break;
			}
			//Not exceded the bounds
			if ((hrs > 24) | (hrs < 0) | (min > 60) | (min < 0)) {
				input.setCustomValidity("The time must meet the require format");
				addError(listerror, "The time must meet the require format");
				isValid = false;
				break;
			}
			break;
		case "phone":
			//Only are considered the Spain numbers without +34
			if (
				(data.length != 9) | //If not contains the length determinated
				!new RegExp("\\d{9}").test(data) //If any char is different a number
			) {
				isValid = false;
				input.setCustomValidity("The telephone must meet the require format");
				addError(listerror, "The telephone must meet the require format");
				break;
			}
			break;
	}
	if (!isValid) {
		input.classList.add("invalid");
		listerror.classList.remove("none");
	} else input.classList.remove("invalid");

	return isValid;
}
/**
 * Add the error to the list
 * @param {HTMLUListElement} listError
 * @param {string} error
 */
function addError(listError, error) {
	const td = document.createElement("li");
	td.classList.add("text-sm");
	td.innerText = error;
	listError.appendChild(td);
}
/**
 *
 * @param {Schedule} data - Schedule data to pass to the form
 * @param {HTMLFormElement} form - Form where introduce the data
 */
export function FillForm(data, form) {
	//Recover data
	let $id = form.querySelector("input[name='schedule-id']");
	let $date = form.querySelector("input[name='schedule-date']");
	let $time = form.querySelector("input[name='schedule-time']");
	let $name = form.querySelector("input[name='pacient-name']");
	let $surname = form.querySelector("input[name='pacient-surname']");
	let $dni = form.querySelector("input[name='pacient-dni']");
	let $phone = form.querySelector("input[name='pacient-telephone']");
	let $birth = form.querySelector("input[name='pacient-birth']");
	let $observs = form.querySelector("input[name='pacient-observs']");

	//Fill the data
	$id.value = data.id;
	$date.value = data.date;
	$time.value = data.time;
	$name.value = data.name;
	$surname.value = data.surname;
	$dni.value = data.dni;
	$phone.value = data.phone;
	$birth.value = data.birth;
	$observs.value = data.observs;

	$observs.dispatchEvent(new Event("input"));
}
