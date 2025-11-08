export default class Schedule {
	constructor(id, date, time, name, surname, dni, phone, birth, observs) {
		this.id = id || crypto.randomUUID();
		this.date = date ?? " ";
		this.time = time ?? " ";
		this.name = name ?? " ";
		this.surname = surname ?? " ";
		this.dni = dni ?? " ";
		this.phone = phone ?? " ";
		this.birth = birth ?? " ";
		this.observs = observs ?? " ";
	}

	//Getter

	//Method
	toString() {
		return JSON.stringify(this);
	}
	/**
	 * parse a string into a Schleude object
	 * @param {string} - The string to try to convert in Schleude object
	 * @returns {Schedule} - The object returned
	 */
	static toSchedule(data) {
		return new Schedule(
			data.id ?? "",
			data.date ?? "",
			data.time ?? "",
			data.name ?? "",
			data.surname ?? "",
			data.dni ?? "",
			data.phone ?? "",
			data.birth ?? "",
			data.observs ?? ""
		);
	}
}

