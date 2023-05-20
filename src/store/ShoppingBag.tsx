import { makeAutoObservable } from "mobx";
import axios from "axios";

import config from '../../config.json';

import MainStore from './Main';
import ProfileStore from './Profile';

import capitalize from "../utils/capitalize";
import deepCopy from "../utils/deepCopy";
import generateCaptchaCode from "../utils/captchaCode";
import { getJWTDecodedFromLocalStorage } from "../utils/localStorage";

class ShoppingBag {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	serverList = ['紫水栈桥', '延夏', '静语庄园', '摩杜纳', '海猫茶屋', '柔风海湾', '琥珀原'];
	cityList = ['利姆萨·罗敏萨', '格里达尼亚', '乌尔达哈'];
	landmarkList = ['以太之光广场', '天气预报员', '旅行莫古力', '综合贸易店'];

	productList = []; // 已加入购物袋的商品清单
	productSelected = []; // 已选中的商品
	productPriceSelected = 0; // 已选中的商品总价

	// BAG
	selectAllButtonAvailable = false; // “全选/全不选”按钮是否可用
	selectAllButtonText = '全选'; // “全选/全不选”按钮上的文字
	removeSelectedButtonAvailable = false; // “移除选中商品”按钮是否可用
	removeAllButtonAvailable = false; // “清空购物袋”按钮是否可用
	submitButtonAvailable = false; // “提交订单”按钮是否可用

	// CHECK OUT
	collectOptions = 'Delivery'; // 取货方式（Delivery = 送货上门，Pickup = 门店自提）
	recipientName = ''; // 收件人角色名称
	recipientServer = ''; // 收件人归属服务器
	recipientServerDropdownOpen = false; // 收件人归属服务器的下拉菜单的展开状态
	deliveryServer = ''; // 收件服务器
	deliveryServerDropdownOpen = false; // 收件人归属服务器的下拉菜单的展开状态
	deliveryAddress = ''; // 收件地址
	deliveryAddressDropdownOpen = false; // 收件人归属服务器的下拉菜单的展开状态
	orderComment = ''; // 订单留言
	pointsConsume = 0; // 使用积分
	checkoutCaptchaField = ''; // 提交订单页面的验证码栏位内容
	checkoutCaptchaCode = ''; // 提交订单页面的验证码
	checkoutResponseMessage = ''; // 提交订单页面的提示文字内容

	url = '';
	navigateTrigger = true;

	triggerNavigation = () => {
		this.navigateTrigger = this.navigateTrigger ? false : true;
	}

	// RESET
	resetSelected = () => {
		this.productSelected = []; // 已选中的商品
		this.productPriceSelected = 0; // 已选中的商品总价
	}

	updateLocalStorage = () => {
		// if(this.productList.length == 0) {
		//     localStorage.setItem('shopping-bag', '[]');
		// } else {
		//     localStorage.setItem('shopping-bag', JSON.stringify(this.productList));
		// }
	}

	updateProductList = () => {
		if (localStorage.length == 0) {
			this.productList = [];
		} else {
			const shoppingBag: any = localStorage.getItem('shopping-bag');
			let newShoppingBag = JSON.parse(shoppingBag);
			this.productList = newShoppingBag;
		}
		this.updateLocalStorage();
		this.updateSelectAllButtonAvailable();
		this.updateRemoveAllButtonAvailable();
	}

	updateProductSelected = (product: any) => {
		let newSelected = deepCopy(this.productSelected);
		if (newSelected.length) {
			for (let i = 0; i < newSelected.length; i++) {
				if (i != newSelected.length - 1) {
					if (newSelected[i].orderId == product.orderId) {
						newSelected.splice(i, 1);
						break;
					}
				} else {
					if (newSelected[i].orderId == product.orderId) {
						newSelected.splice(i, 1);
						break;
					} else {
						newSelected.push(product);
						break;
					}
				}
			}
		} else {
			newSelected.push(product);
		}
		this.productSelected = newSelected;
		this.updateProductPriceSelected();
		this.updateRemoveSelectedButtonAvailable();
		this.updateSubmitButtonAvailable();
	}

	updateProductPriceSelected = () => {
		const list = deepCopy(this.productSelected);
		let price = 0;
		for (let i = 0; i < list.length; i++) {
			price += list[i].price;
		}
		this.productPriceSelected = price;
	}

	// Button
	updateSelectAllButtonAvailable = () => {
		if (this.productList.length != 0) {
			this.selectAllButtonAvailable = true;
			if (this.productList.length == this.productSelected.length) {
				this.selectAllButtonText = '全不选';
			} else {
				this.selectAllButtonText = '全选';
			}
		} else {
			this.selectAllButtonAvailable = false;
		}
	}

	selectAllProduct = () => {
		const list = deepCopy(this.productList);
		this.productSelected = list;
		this.updateProductPriceSelected();
		this.updateRemoveSelectedButtonAvailable();
		this.updateSubmitButtonAvailable();
	}

	deselectAllProduct = () => {
		this.productSelected = [];
		this.updateProductPriceSelected();
		this.updateRemoveSelectedButtonAvailable();
		this.updateSubmitButtonAvailable();
	}

	updateRemoveSelectedButtonAvailable = () => {
		if (this.productSelected.length != 0) {
			this.removeSelectedButtonAvailable = true;
		} else {
			this.removeSelectedButtonAvailable = false;
		}
	}

	removeSelectedProduct = () => {
		const selected = deepCopy(this.productSelected);
		let list = deepCopy(this.productList);
		for (let i = 0; i < selected.length; i++) {
			for (let j = 0; j < list.length; j++) {
				if (selected[i].orderId == list[j].orderId) {
					list.splice(j, 1);
					break;
				}
			}
		}
		this.productList = list;
		this.productSelected = [];
		this.updateLocalStorage();
		this.updateSelectAllButtonAvailable();
		this.updateRemoveAllButtonAvailable();
		this.updateProductPriceSelected();
		this.updateRemoveSelectedButtonAvailable();
		this.updateSubmitButtonAvailable();
	}

	updateRemoveAllButtonAvailable = () => {
		if (this.productList.length != 0) {
			this.removeAllButtonAvailable = true;
		} else {
			this.removeAllButtonAvailable = false;
		}
	}

	removeAllProduct = () => {
		this.productList = [];
		this.productSelected = [];
		this.productPriceSelected = 0;
		this.updateLocalStorage();
	}

	updateSubmitButtonAvailable = () => {
		if (this.productSelected.length != 0) {
			this.submitButtonAvailable = true;
		} else {
			this.submitButtonAvailable = false;
		}
	}

	// CHECK OUT
	updateCollectOptions = (value?: string) => {
		if (value != undefined) {
			this.collectOptions = value;
		} else {
			this.collectOptions = this.collectOptions == 'Pickup' ? 'Delivery' : 'Pickup';
		}
	}

	bindRecipientName = (event: any) => {
		this.recipientName = event.target.value;
	}

	checkRecipientName = () => {
		const name = capitalize(this.recipientName);
		if (name.length > 6) {
			this.recipientName = name.substring(0, 6);
		} else {
			this.recipientName = name;
		}
	}

	updateRecipientServer = (value: any) => {
		this.recipientServer = value;
	}

	updateRecipientServerDropdownOpen = (boolean?: boolean) => {
		if (boolean != undefined) {
			this.recipientServerDropdownOpen = boolean;
		} else {
			this.recipientServerDropdownOpen = this.recipientServerDropdownOpen ? false : true;
		}
	}

	updateDeliverServer = (value: any) => {
		this.deliveryServer = value;
	}

	updateDeliverServerDropdownOpen = (boolean?: boolean) => {
		if (boolean != undefined) {
			this.deliveryServerDropdownOpen = boolean;
		} else {
			this.deliveryServerDropdownOpen = this.deliveryServerDropdownOpen ? false : true;
		}
	}

	updateDeliverAddress = (value: any) => {
		this.deliveryAddress = value;
	}

	updateDeliverAddressDropdownOpen = (boolean?: boolean) => {
		if (boolean != undefined) {
			this.deliveryAddressDropdownOpen = boolean;
		} else {
			this.deliveryAddressDropdownOpen = this.deliveryAddressDropdownOpen ? false : true;
		}
	}

	bindOrderComment = (event: any) => {
		this.orderComment = event.target.value;
	}

	bindPointsConsume = (event: any) => {
		let value = event.target.value;
		value = Number(value.replace(/[^0-9]/g, ''));
		if (value == null) {
			value = 0;
		} else {
			if (value > this.productPriceSelected) {
				value = this.productPriceSelected;
			}
			if (value > ProfileStore.latestProfile.points) {
				value = ProfileStore.latestProfile.points;
			}
		}
		this.pointsConsume = value;
	}

	resetPointsConsume = () => {
		this.pointsConsume = 0;
	}

	// Captcha
	bindCheckoutCaptchaField = (event: any) => {
		this.checkoutCaptchaField = String(event.target.value).toUpperCase();
	}

	clearCheckoutCaptchaField = () => {
		this.checkoutCaptchaField = '';
	}

	updateCheckoutCaptchaCode = (code: string) => {
		this.checkoutCaptchaCode = code.toUpperCase();
	}

	checkoutFinalCheck = async () => {
		this.checkoutResponseMessage = '';
		let available = true;
		if (this.recipientName == '') {
			available = false;
			this.checkoutResponseMessage = '您需要先填写收件人角色名称';
		} else if (this.recipientServer == '') {
			available = false;
			this.checkoutResponseMessage = '您需要选择收件人归属服务器';
		} else if (this.collectOptions == 'Delivery' && this.deliveryServer == '') {
			available = false;
			this.checkoutResponseMessage = '您需要选择收件服务器';
		} else if (this.collectOptions == 'Delivery' && this.deliveryAddress == '') {
			available = false;
			this.checkoutResponseMessage = '您需要选择收件地址';
		} else if (this.checkoutCaptchaField != this.checkoutCaptchaCode) {
			available = false;
			this.checkoutResponseMessage = '验证码不正确，已为您更换新的验证码，请重新输入';
		}
		// 重置验证码
		this.clearCheckoutCaptchaField();
		this.updateCheckoutCaptchaCode(generateCaptchaCode('checkout-captcha-image'));
		// 所有检测通过，则向服务器发送请求
		if (available) {
			const jwtDecoded: any = getJWTDecodedFromLocalStorage();
			const userId = jwtDecoded == null ? '' : jwtDecoded.id;
			await axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/checkout`, {
				userId: userId,
				productList: this.productSelected,
				collectOptions: this.collectOptions,
				recipientName: this.recipientName,
				recipientServer: this.recipientServer,
				deliveryServer: this.deliveryServer,
				deliveryAddress: this.deliveryAddress,
				orderComment: this.orderComment,
				pointsConsume: this.pointsConsume
			})
				.then(response => {
					MainStore.updateLoaderLoading(true, '结算中', '正在为您提交您的订单');
					setTimeout(() => {
						this.removeSelectedProduct();
						this.url = `/query/${response.data.orderId}`;
						this.triggerNavigation();
						MainStore.updateLoaderLoading(false, '完成', '已为您完成提交，正在为您跳转到订单页面');
					}, 1500);
				})
				.catch(error => {
					if (error.code == 'ERR_NETWORK') {
						this.checkoutResponseMessage = '您的网络连接可能断开了或服务器未启动';
					} else {
						this.checkoutResponseMessage = error.response.data;
					}
				});
		}
	}
}

export default new ShoppingBag();