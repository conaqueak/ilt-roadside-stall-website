import { makeAutoObservable } from "mobx";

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
}

export default new ShoppingBag();