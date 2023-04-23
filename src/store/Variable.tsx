import { makeAutoObservable } from "mobx";
import axios from 'axios';

import config from '../../config.json';

class Variable {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	openingStatus: boolean = false;

	openingStatusUpdate = () => {
		axios.post(`${config.SERVER_API_URL_PREFIX}/variable/opening_status`)
			.then(response => {
				this.openingStatus = response.data.value == 'true' ? true : false;
			})
			.catch(error => {
				console.log(error);
			})
	}
}

export default new Variable();