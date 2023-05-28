import { makeAutoObservable } from "mobx";

class Query {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	orderObject: any = {}; // 订单查询的订单对象
	productObject: any = undefined;
	searchValue = ''; // 订单查询的搜索栏的内容
	searchTipMessage = ''; // 订单查询的搜索栏的提示文字

	url = '';
	navigateTrigger = true;
}

export default new Query();