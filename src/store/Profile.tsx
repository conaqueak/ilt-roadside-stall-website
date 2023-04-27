import { makeAutoObservable } from "mobx";
import axios from "axios";

import config from '../../config.json';

import { getJWTDecodedFromLocalStorage } from '../utils/localStorage';

class Profile {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	latestProfile: any = null; // 最新的个人信息数据
	latestAccessPermission: any = []; // 最新的持有权限数据

	majorErrorMessage = ''; // 个人信息页面的总错误信息

	currentName = ''; // 当前名称
	currentAccount = ''; // 当前账号
	currentQQ = ''; // 当前绑定QQ

	newNameField = ''; // 新名称栏位的内容
	newNameFieldValid = true; // 新名称栏位内容的有效性
	newAccountField = ''; // 新账号栏位的内容
	newAccountFieldValid = true; // 新账号栏位内容的有效性
	newPasswordField = ''; // 新密码栏位的内容
	newPasswordFieldValid = true; // 新密码栏位内容的有效性
	newQQField = ''; // 新绑定QQ栏位的内容
	newQQFieldValid = true; // 新绑定QQ栏位内容的有效性
	newVerificationField = ''; // 新认证码栏位的内容

	changeNameTip = '长度为1-16位，可由汉字、英文字母与数字组成，每个汉字会占用2位长度'; // 修改名称板块的提示文字内容
	changeAccountTip = '长度为6-16位，可由英文字母与数字组成，以英文字母开头'; // 修改账号板块的提示文字内容
	changePasswordTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成'; // 修改密码板块的提示文字内容
	changeQQTip = '请向客户支持人员获取新QQ的认证码'; // 修改绑定QQ板块的提示文字内容

	passwordDisplay = false; // 新密码栏位的内容是否明文显示

	applyResponseMessage = ''; // 保存并更新按钮附近的提示文字内容
	applyResponseType = ''; // 保存并更新按钮附近的提示文字类型

	resetAll = () => {
		this.majorErrorMessage = ''; // 个人信息页面的总错误信息

		this.currentName = ''; // 当前名称
		this.currentAccount = ''; // 当前账号
		this.currentQQ = ''; // 当前绑定QQ

		this.newNameField = ''; // 新名称栏位的内容
		this.newNameFieldValid = true; // 新名称栏位内容的有效性
		this.newAccountField = ''; // 新账号栏位的内容
		this.newAccountFieldValid = true; // 新账号栏位内容的有效性
		this.newPasswordField = ''; // 新密码栏位的内容
		this.newPasswordFieldValid = true; // 新密码栏位内容的有效性
		this.newQQField = ''; // 新绑定QQ栏位的内容
		this.newQQFieldValid = true; // 新绑定QQ栏位内容的有效性
		this.newVerificationField = ''; // 新认证码栏位的内容

		this.changeNameTip = '长度为1-16位，可由汉字、英文字母与数字组成，每个汉字会占用2位长度'; // 修改名称板块的提示文字内容
		this.changeAccountTip = '长度为6-16位，可由英文字母与数字组成，以英文字母开头'; // 修改账号板块的提示文字内容
		this.changePasswordTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成'; // 修改密码板块的提示文字内容
		this.changeQQTip = '请向客户支持人员获取新QQ的认证码'; // 修改绑定QQ板块的提示文字内容

		this.passwordDisplay = false; // 新密码栏位的内容是否明文显示

		this.applyResponseMessage = ''; // 保存并更新按钮附近的提示文字内容
		this.applyResponseType = ''; // 保存并更新按钮附近的提示文字类型
	}

	updateLatestProfile = async () => {
		const jwtDecoded: any = getJWTDecodedFromLocalStorage();
		if (jwtDecoded != null) {
			await axios.post(`${config.SERVER_API_URL_PREFIX}/auth/get_profile_information`, {
				id: jwtDecoded.id
			})
				.then(response => {
					this.latestProfile = response.data;
					this.latestAccessPermission = response.data.permission.split(',');
					// console.log(this.latestAccessPermission)
				})
				.catch(error => {
					console.log(error);
				});
		} else {
			this.latestProfile = null;
			this.latestAccessPermission = [];
		}
	}

	clearLatestProfile = () => {
		this.latestProfile = null;
	}

	updateMajorErrorMessage = (message: string) => {
		this.majorErrorMessage = message;
	}

	requestProfileInformation = () => {
		const jwtDecoded: any = getJWTDecodedFromLocalStorage();
		if (jwtDecoded != null) {
			axios.post(`${config.SERVER_API_URL_PREFIX}/auth/get_profile_information`, {
				id: jwtDecoded.id
			}, { timeout: 5000 })
				.then(response => {
					this.currentName = response.data.name;
					this.currentAccount = response.data.account;
					this.currentQQ = response.data.qq;
				})
				.catch(error => {
					if (error.code == 'ERR_NETWORK') {
						this.majorErrorMessage = '您的网络连接可能断开了或服务器未启动';
					} else {
						this.majorErrorMessage = error.response.data;
					}
					return null;
				});
		} else {
			return;
		}
	}

	bindNewNameField = (event: any) => {
		this.newNameField = event.target.value;
	}

	checkNewNameField = () => {
		// 在判断之前先计算栏位内容长度
		let byteLength = 0;
		for (let i = 0; i < this.newNameField.length; i++) {
			if (this.newNameField.charCodeAt(i) <= 127) {
				byteLength += 1;
			} else {
				byteLength += 2;
			}
		}
		// 判断栏位内容是否符合条件
		if (this.newNameField.length == 0) {
			this.newNameFieldValid = true;
		} else if (byteLength < 1 || byteLength > 16) {
			this.newNameFieldValid = false;
			this.changeNameTip = `名称长度需为1-16位，您提供了${byteLength}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9A-Za-z\u4E00-\u9FA5]*$/.test(this.newNameField)) {
			this.newNameFieldValid = false;
			this.changeNameTip = `名称只能由汉字、英文字母与数字组成 [○･｀Д´･ ○]！`;
		} else {
			this.newNameFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.newNameFieldValid) {
			this.changeNameTip = '长度为1-16位，可由汉字、英文字母与数字组成，每个汉字会占用2位长度';
		}
	}

	bindNewAccountField = (event: any) => {
		this.newAccountField = event.target.value;
	}

	checkNewAccountField = () => {
		// 判断栏位内容是否符合条件
		if (this.newAccountField.length == 0) {
			this.newAccountFieldValid = true;
		} else if (this.newAccountField.length < 6 || this.newAccountField.length > 16) {
			this.newAccountFieldValid = false;
			this.changeAccountTip = `账号长度需为6-16位，您提供了${this.newAccountField.length}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9a-zA-Z]{6,16}$/.test(this.newAccountField)) {
			this.newAccountFieldValid = false;
			this.changeAccountTip = `账号只能由英文字母与数字组成 [○･｀Д´･ ○]！`;
		} else if (!/^[a-zA-Z]/.test(this.newAccountField)) {
			this.newAccountFieldValid = false;
			this.changeAccountTip = `账号需以英文字母开头 [○･｀Д´･ ○]！`;
		} else {
			this.newAccountFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.newAccountFieldValid) {
			this.changeAccountTip = '长度为6-16位，可由英文字母与数字组成，以英文字母开头';
		}
	}

	bindNewPasswordField = (event: any) => {
		this.newPasswordField = event.target.value;
	}

	checkNewPasswordField = () => {
		// 判断栏位内容是否符合条件
		if (this.newPasswordField.length == 0) {
			this.newPasswordFieldValid = true;
		} else if (this.newPasswordField.length < 6 || this.newPasswordField.length > 20) {
			this.newPasswordFieldValid = false;
			this.changePasswordTip = `密码长度需为6-20位，您提供了${this.newPasswordField.length}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9a-zA-Z\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]*$/.test(this.newPasswordField)) {
			this.newPasswordFieldValid = false;
			this.changePasswordTip = `密码只能由英文字母、英文符号与数字组成 [○･｀Д´･ ○]！`;
		} else {
			this.newPasswordFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.newPasswordFieldValid) {
			this.changePasswordTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成';
		}
	}

	bindNewQQField = (event: any) => {
		this.newQQField = event.target.value;
	}

	checkNewQQField = () => {
		// 判断栏位内容是否符合条件
		if (this.newQQField.length == 0) {
			this.newQQFieldValid = true;
		} else if (this.newQQField.length > 20) {
			this.newQQFieldValid = false;
			this.changeQQTip = `QQ账号长度过长了，您提供了${this.newQQField.length}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9]+$/.test(this.newQQField)) {
			this.newQQFieldValid = false;
			this.changeQQTip = `QQ账号只能由数字组成 [○･｀Д´･ ○]！`;
		} else {
			this.newQQFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.newQQFieldValid) {
			this.changeQQTip = '请向客户支持人员获取新QQ的认证码';
		}
	}

	bindNewVerificationField = (event: any) => {
		this.newVerificationField = event.target.value;
	}

	updatePasswordDisplay = (boolean?: boolean) => {
		if (boolean != undefined) {
			this.passwordDisplay = boolean;
		} else {
			this.passwordDisplay = this.passwordDisplay ? false : true;
		}
	}

	applyFinalCheck = () => {
		this.applyResponseType = 'error';
		this.applyResponseMessage = '';
		let available = true;
		if (this.newNameField.length == 0 && this.newAccountField.length == 0 && this.newPasswordField.length == 0 && this.newQQField.length == 0 && this.newVerificationField.length == 0) {
			available = false;
			this.applyResponseMessage = '没有任何栏位填写了内容';
		} else if (!this.newNameFieldValid || !this.newAccountFieldValid || !this.newPasswordFieldValid || !this.newQQFieldValid) {
			available = false;
			this.applyResponseMessage = '有部分栏位填写不正确，已为您高亮显示';
		} else if (this.newQQField.length != 0 && !/^[0-9]{6}$/.test(this.newVerificationField)) {
			available = false;
			this.applyResponseMessage = '您需要先向自助客户支持人员申请认证码';
		}
		// 如果所有检测通过，则向服务器发起请求
		if (available) {
			const jwtDecoded: any = getJWTDecodedFromLocalStorage();
			axios.post(`${config.SERVER_API_URL_PREFIX}/auth/update_profile_information`, {
				id: jwtDecoded.id,
				name: this.newNameField,
				account: this.newAccountField,
				password: this.newPasswordField,
				qq: this.newQQField,
				verificationCode: this.newVerificationField
			})
				.then(response => {
					this.resetAll();
					this.applyResponseType = 'success';
					this.applyResponseMessage = '已成功为阁下更新个人信息 (ﾉ´▽｀)ﾉ♪';
					this.updateLatestProfile();
				})
				.catch(error => {
					if (error.code == 'ERR_NETWORK') {
						this.applyResponseMessage = '您的网络连接可能断开了或服务器未启动';
					} else {
						this.applyResponseMessage = error.response.data;
					}
				});
		}
	}
}

export default new Profile();