import { makeAutoObservable } from "mobx";

class Calculator {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	displayComponent = 'Configuration'; // 当前展示的组件名称

	updateDisplayComponent = (name: string) => {
		this.displayComponent = name;
	}
}

export default new Calculator();