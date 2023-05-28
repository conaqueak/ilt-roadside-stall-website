import { makeAutoObservable } from "mobx";
import axios from "axios";

import config from '../../config.json';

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

	triggerNavigation = () => {
		this.navigateTrigger = this.navigateTrigger ? false : true;
	}

	searchOrder = () => {
		// 检查查询值是否为有效值
		if (this.searchValue.length == 0) {
			this.searchTipMessage = '请在上方搜索栏中输入您需要查询的完整订单号';
			return;
		} else if (this.searchValue.length != 17) {
			this.searchTipMessage = '您输入的订单号不存在';
			return;
		}

		// 向服务器发起查询请求并接收结果
		axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/search_order`, {
			orderId: this.searchValue
		})
			.then(response => {
				// console.log(response);
				this.url = `/query/${response.data.orderId}`;
				this.triggerNavigation();
			})
			.catch(error => {
				this.searchTipMessage = error.response.data;
				console.log(error);
			})
	}

	getOrder = (orderId: string) => {
		// 检查查询值是否为有效值
		if (orderId.length == 0) {
			return;
		} else if (orderId.length != 17) {
			return;
		}

		// 向服务器发起查询请求并接收结果
		axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/get_order`, {
			orderId: orderId
		})
			.then(response => {
				this.orderObject = response.data;
				console.log(response);
			})
			.catch(error => {
				console.log(error);
			})
	}

	getProduct = (productId: string) => {
		// 检查查询值是否为有效值
		if (productId.length == 0) {
			return;
		} else if (productId.length != 17) {
			return;
		}

		// 向服务器发起查询请求并接收结果
		axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/get_product`, {
			productId: productId
		})
			.then(response => {
				this.productObject = response.data;
				console.log(response);
			})
			.catch(error => {
				console.log(error);
			})
	}

	bindSearchValue = (event: any) => {
		this.clearSearchTipMessage();
		this.searchValue = event.target.value.replace(/[^0-9]/g, '');
	}

	clearSearchTipMessage = () => {
		this.searchTipMessage = '';
	}
}

export default new Query();