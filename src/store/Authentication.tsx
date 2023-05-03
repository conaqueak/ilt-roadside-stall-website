import { makeAutoObservable } from "mobx";
import config from '../../config.json';

import axios from "axios";
import jwtDecode from "jwt-decode";

import MainStore from './Main';
import ProfileStore from './Profile';

import generateCaptchaCode from "../utils/captchaCode";

class Authentication {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	authOpen = false; // 认证面板是否开启
	authMode = 'login'; // 当前认证模式（login = 登录，register = 注册，findback = 找回）

	passwordDisplay = false; // 密码栏是否显示明文密码

	currentUsername: string | null = null; // 当前登录的账号的名称（如果没有登录则为空）

	updateCurrentUsername = (username: string | null) => {
		this.currentUsername = username;
	}

	// register
	registerAccountField = ''; // 注册页的账号栏位内容
	registerAccountFieldValid = true; // 注册页的账号栏位内容的有效性
	registerAccountFieldTip = '长度为6-16位，可由英文字母与数字组成，以英文字母开头'; // 注册页的账号栏位的提示文字内容

	registerPasswordField = ''; // 注册页的密码栏位内容
	registerPasswordFieldValid = true; // 注册页的密码栏位内容的有效性
	registerPasswordFieldTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成'; // 注册页的密码栏位的提示文字内容

	registerQQField = ''; // 注册页的QQ栏位内容
	registerQQFieldValid = true; // 注册页的QQ栏位内容的有效性
	registerQQFieldTip = '提供的QQ账号将与该账号绑定，并作身份核实之用'; // 注册页的QQ栏位的提示文字内容

	registerVerificationField = ''; // 注册页的认证码栏位内容
	registerVerificationFieldValid = true; // 注册页的认证码栏位内容的有效性

	registerCaptchaField = ''; // 注册页的验证码栏位内容
	registerCaptchaFieldValid = true; // 注册页的验证码栏位内容的有效性

	registerCaptchaCode = ''; // 注册页的验证码

	registerErrorMessage = ''; // 注册页的错误提示文字内容

	// login
	loginAccountField = ''; // 登录页的账号栏位内容
	loginAccountFieldValid = true; // 登录页的账号栏位内容的有效性

	loginPasswordField = ''; // 登录页的密码栏位内容
	loginPasswordFieldValid = true;  // 登录页的密码栏位内容的有效性

	loginCaptchaField = ''; // 登录页的验证码栏位内容
	loginCaptchaFieldValid = true;  // 登录页的验证码栏位内容的有效性

	loginCaptchaCode = ''; // 登录页的验证码

	loginErrorMessage = ''; // 登录页的错误提示文字内容

	// findback
	findbackAccountField = ''; // 找回页的账号栏位内容
	findbackAccountFieldValid = true; // 找回页的账号栏位内容的有效性
	findbackAccountFieldTip = '需要找回密码的账号'; // 找回页的账号栏位的提示文字内容

	findbackPasswordField = ''; // 找回页的密码栏位内容
	findbackPasswordFieldValid = true; // 找回页的密码栏位内容的有效性
	findbackPasswordFieldTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成'; // 找回页的密码栏位的提示文字内容

	findbackQQField = ''; // 找回页的QQ栏位内容
	findbackQQFieldValid = true; // 找回页的QQ栏位内容的有效性
	findbackQQFieldTip = '注册时所绑定的QQ账号'; // 找回页的QQ栏位的提示文字内容

	findbackVerificationField = ''; // 找回页的认证码栏位内容
	findbackVerificationFieldValid = true; // 找回页的认证码栏位内容的有效性

	findbackCaptchaField = ''; // 找回页的验证码栏位内容
	findbackCaptchaFieldValid = true; // 找回页的验证码栏位内容的有效性

	findbackCaptchaCode = ''; // 找回页的验证码

	findbackErrorMessage = ''; // 找回页的错误提示文字内容

	resetAll = () => {
		this.authOpen = false; // 认证面板是否开启
		this.authMode = 'login'; // 当前认证模式（login = 登录，register = 注册，findback = 找回）

		this.passwordDisplay = false; // 密码栏是否显示明文密码

		// register
		this.registerAccountField = ''; // 注册页的账号栏位内容
		this.registerAccountFieldValid = true; // 注册页的账号栏位内容的有效性
		this.registerAccountFieldTip = '长度为6-16位，可由英文字母与数字组成，以英文字母开头'; // 注册页的账号栏位的提示文字内容

		this.registerPasswordField = ''; // 注册页的密码栏位内容
		this.registerPasswordFieldValid = true; // 注册页的密码栏位内容的有效性
		this.registerPasswordFieldTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成'; // 注册页的密码栏位的提示文字内容

		this.registerQQField = ''; // 注册页的QQ栏位内容
		this.registerQQFieldValid = true; // 注册页的QQ栏位内容的有效性
		this.registerQQFieldTip = '提供的QQ账号将与该账号绑定，并作身份核实之用'; // 注册页的QQ栏位的提示文字内容

		this.registerVerificationField = ''; // 注册页的认证码栏位内容
		this.registerVerificationFieldValid = true; // 注册页的认证码栏位内容的有效性

		this.registerCaptchaField = ''; // 注册页的验证码栏位内容
		this.registerCaptchaFieldValid = true; // 注册页的验证码栏位内容的有效性

		this.registerCaptchaCode = ''; // 注册页的验证码

		this.registerErrorMessage = ''; // 注册页的错误提示文字内容

		// login
		this.loginAccountField = ''; // 登录页的账号栏位内容
		this.loginAccountFieldValid = true; // 登录页的账号栏位内容的有效性

		this.loginPasswordField = ''; // 登录页的密码栏位内容
		this.loginPasswordFieldValid = true;  // 登录页的密码栏位内容的有效性

		this.loginCaptchaField = ''; // 登录页的验证码栏位内容
		this.loginCaptchaFieldValid = true;  // 登录页的验证码栏位内容的有效性

		this.loginCaptchaCode = ''; // 登录页的验证码

		this.loginErrorMessage = ''; // 登录页的错误提示文字内容

		// findback
		this.findbackAccountField = ''; // 找回页的账号栏位内容
		this.findbackAccountFieldValid = true; // 找回页的账号栏位内容的有效性
		this.findbackAccountFieldTip = '需要找回密码的账号'; // 找回页的账号栏位的提示文字内容

		this.findbackPasswordField = ''; // 找回页的密码栏位内容
		this.findbackPasswordFieldValid = true; // 找回页的密码栏位内容的有效性
		this.findbackPasswordFieldTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成'; // 找回页的密码栏位的提示文字内容

		this.findbackQQField = ''; // 找回页的QQ栏位内容
		this.findbackQQFieldValid = true; // 找回页的QQ栏位内容的有效性
		this.findbackQQFieldTip = '注册时所绑定的QQ账号'; // 找回页的QQ栏位的提示文字内容

		this.findbackVerificationField = ''; // 找回页的认证码栏位内容
		this.findbackVerificationFieldValid = true; // 找回页的认证码栏位内容的有效性

		this.findbackCaptchaField = ''; // 找回页的验证码栏位内容
		this.findbackCaptchaFieldValid = true; // 找回页的验证码栏位内容的有效性

		this.findbackCaptchaCode = ''; // 找回页的验证码

		this.findbackErrorMessage = ''; // 找回页的错误提示文字内容
	}

	updateAuthOpen = (boolean?: boolean) => {
		if (boolean == undefined) {
			this.authOpen = this.authOpen ? false : true;
		} else {
			this.authOpen = boolean;
		}
	}

	updateAuthMode = (mode: string) => {
		this.authMode = mode;
	}

	updatePasswordDisplay = (boolean?: boolean) => {
		if (boolean == undefined) {
			this.passwordDisplay = this.passwordDisplay ? false : true;
		} else {
			this.passwordDisplay = boolean;
		}
	}

	// Field: Login
	bindLoginAccountField = (event: any) => {
		this.loginAccountField = event.target.value;
	}

	checkLoginAccountField = () => {
		this.loginAccountFieldValid = true;
	}

	bindLoginPasswordField = (event: any) => {
		this.loginPasswordField = event.target.value;
	}

	checkLoginPasswordField = () => {
		this.loginPasswordFieldValid = true;
	}

	bindLoginCaptchaField = (event: any) => {
		this.loginCaptchaField = String(event.target.value).toUpperCase();
	}

	clearLoginCaptchaField = () => {
		this.loginCaptchaField = '';
	}

	checkLoginCaptchaField = () => {
		this.loginCaptchaFieldValid = true;
	}

	updateLoginCaptchaCode = (code: string) => {
		this.loginCaptchaCode = code.toUpperCase();
	}

	loginFinalCheck = () => {
		this.loginErrorMessage = '';
		let available = true;
		if (this.loginAccountField.length == 0 || this.loginPasswordField.length == 0 || this.loginCaptchaField.length == 0) {
			available = false;
			if (this.loginAccountField.length == 0) {
				this.loginAccountFieldValid = false;
			}
			if (this.loginPasswordField.length == 0) {
				this.loginPasswordFieldValid = false;
			}
			if (this.loginCaptchaField.length == 0) {
				this.loginCaptchaFieldValid = false;
			}
			this.loginErrorMessage = '所有栏位都为必填栏位，已为您高亮显示空栏位';
		} else if (this.loginCaptchaField != this.loginCaptchaCode) {
			available = false;
			this.loginErrorMessage = '验证码不正确，已为您更换新的验证码，请重新输入';
		} else if (
			this.loginAccountField.length < 6 ||
			this.loginAccountField.length > 16 ||
			this.loginPasswordField.length < 6 ||
			this.loginPasswordField.length > 20 ||
			!/^[a-zA-Z][0-9a-zA-Z]{5,15}$/.test(this.loginAccountField) ||
			!/^[0-9a-zA-Z\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]*$/.test(this.loginPasswordField)
		) {
			available = false;
			this.loginErrorMessage = '账号或密码不正确_(:з」∠)_';
		}
		// 重置验证码
		this.loginCaptchaField = '';
		this.updateLoginCaptchaCode(generateCaptchaCode('login-captcha-image'));
		// 如果所有检测通过，则向服务器发起请求
		if (available) {
			axios.post(`${config.SERVER_API_URL_PREFIX}/auth/login`, {
				account: this.loginAccountField,
				password: this.loginPasswordField
			}, { timeout: 5000 })
				.then(response => {
					localStorage.setItem('token', response.data);
					const tokenDecoded: any = jwtDecode(response.data);
					MainStore.updateLoaderLoading(true, '登录中', `正在为您登录`);
					setTimeout(() => {
						ProfileStore.updateLatestProfile();
						MainStore.updateLoaderLoading(false, '已登录', `欢迎回来！${tokenDecoded.name} 阁下。`);
						this.resetAll();
					}, 1500);
				})
				.catch(error => {
					if (error.code == 'ERR_NETWORK') {
						this.loginErrorMessage = '您的网络连接可能断开了或服务器未启动';
					} else {
						this.loginErrorMessage = error.response.data;
					}
				});
		}
	}

	// Field: Register
	bindRegisterAccountField = (event: any) => {
		this.registerAccountField = event.target.value;
	}

	checkRegisterAccountField = () => {
		// 判断栏位内容是否符合条件
		if (this.registerAccountField.length == 0) {
			this.registerAccountFieldValid = true;
		} else if (this.registerAccountField.length < 6 || this.registerAccountField.length > 16) {
			this.registerAccountFieldValid = false;
			this.registerAccountFieldTip = `账号长度需为6-16位，您提供了${this.registerAccountField.length}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9a-zA-Z]{6,16}$/.test(this.registerAccountField)) {
			this.registerAccountFieldValid = false;
			this.registerAccountFieldTip = `账号只能由英文字母与数字组成 [○･｀Д´･ ○]！`;
		} else if (!/^[a-zA-Z]/.test(this.registerAccountField)) {
			this.registerAccountFieldValid = false;
			this.registerAccountFieldTip = `账号需以英文字母开头 [○･｀Д´･ ○]！`;
		} else {
			this.registerAccountFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.registerAccountFieldValid) {
			this.registerAccountFieldTip = '长度为6-16位，可由英文字母与数字组成，以英文字母开头';
		}
	}

	bindRegisterPasswordField = (event: any) => {
		this.registerPasswordField = event.target.value;
	}

	checkRegisterPasswordField = () => {
		// 判断栏位内容是否符合条件
		if (this.registerPasswordField.length == 0) {
			this.registerPasswordFieldValid = true;
		} else if (this.registerPasswordField.length < 6 || this.registerPasswordField.length > 20) {
			this.registerPasswordFieldValid = false;
			this.registerPasswordFieldTip = `密码长度需为6-20位，您提供了${this.registerPasswordField.length}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9a-zA-Z\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]*$/.test(this.registerPasswordField)) {
			this.registerPasswordFieldValid = false;
			this.registerPasswordFieldTip = `密码只能由英文字母、英文符号与数字组成 [○･｀Д´･ ○]！`;
		} else {
			this.registerPasswordFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.registerPasswordFieldValid) {
			this.registerPasswordFieldTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成';
		}
	}

	bindRegisterQQField = (event: any) => {
		this.registerQQField = event.target.value;
	}

	checkRegisterQQField = () => {
		// 判断栏位内容是否符合条件
		if (this.registerQQField.length == 0) {
			this.registerQQFieldValid = true;
		} else if (this.registerQQField.length > 20) {
			this.registerQQFieldValid = false;
			this.registerQQFieldTip = `QQ账号长度过长了，您提供了${this.registerQQField.length}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9]+$/.test(this.registerQQField)) {
			this.registerQQFieldValid = false;
			this.registerQQFieldTip = `QQ账号只能由数字组成 [○･｀Д´･ ○]！`;
		} else {
			this.registerQQFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.registerQQFieldValid) {
			this.registerQQFieldTip = '提供的QQ账号将与该账号绑定，并作身份核实之用';
		}
	}

	bindRegisterVerificationField = (event: any) => {
		this.registerVerificationField = event.target.value;
	}

	checkRegisterVerificationField = () => {
		this.registerVerificationFieldValid = true;
	}

	bindRegisterCaptchaField = (event: any) => {
		this.registerCaptchaField = String(event.target.value).toUpperCase();
	}

	clearRegisterCaptchaField = () => {
		this.registerCaptchaField = '';
	}

	checkRegisterCaptchaField = () => {
		this.registerCaptchaFieldValid = true;
	}

	updateRegisterCaptchaCode = (code: string) => {
		this.registerCaptchaCode = code.toUpperCase();
	}

	registerFinalCheck = async () => {
		this.registerErrorMessage = '';
		let available = true;
		if (this.registerAccountField.length == 0 || this.registerPasswordField.length == 0 || this.registerQQField.length == 0 || this.registerVerificationField.length == 0 || this.registerCaptchaField.length == 0) {
			available = false;
			if (this.registerAccountField.length == 0) {
				this.registerAccountFieldValid = false;
			}
			if (this.registerPasswordField.length == 0) {
				this.registerPasswordFieldValid = false;
			}
			if (this.registerQQField.length == 0) {
				this.registerQQFieldValid = false;
			}
			if (this.registerVerificationField.length == 0) {
				this.registerVerificationFieldValid = false;
			}
			if (this.registerCaptchaField.length == 0) {
				this.registerCaptchaFieldValid = false;
			}
			this.registerErrorMessage = '所有栏位都为必填栏位，已为您高亮显示空栏位';
		} else if (!this.registerAccountFieldValid || !this.registerPasswordFieldValid || !this.registerQQFieldValid || !this.registerVerificationFieldValid || !this.registerCaptchaFieldValid) {
			available = false;
			this.registerErrorMessage = '有部分栏位填写不正确，已为您高亮显示';
		} else if (this.registerCaptchaField != this.registerCaptchaCode) {
			available = false;
			this.registerErrorMessage = '验证码不正确，已为您更换新的验证码，请重新输入';
		} else if (!/^[0-9]{6}$/.test(this.registerVerificationField)) {
			available = false;
			this.registerErrorMessage = '您需要先向自助客户支持人员申请认证码';
		}
		// 重置验证码
		this.registerCaptchaField = '';
		this.updateRegisterCaptchaCode(generateCaptchaCode('register-captcha-image'));
		// 如果所有检测通过，则向服务器发起请求
		if (available) {
			axios.post(`${config.SERVER_API_URL_PREFIX}/auth/register`, {
				account: this.registerAccountField,
				password: this.registerPasswordField,
				qq: this.registerQQField,
				verificationCode: this.registerVerificationField
			})
				.then(response => {
					localStorage.setItem('token', response.data);
					const tokenDecoded: any = jwtDecode(response.data);
					MainStore.updateLoaderLoading(true, '注册中', `正在为您注册`);
					setTimeout(() => {
						MainStore.updateLoaderLoading(false, '注册完成', `${tokenDecoded.name} 阁下，您的登记手续已完成，欢迎光临！`);
						this.resetAll();
					}, 1500);
				})
				.catch(error => {
					if (error.code == 'ERR_NETWORK') {
						this.registerErrorMessage = '您的网络连接可能断开了或服务器未启动';
					} else {
						this.registerErrorMessage = error.response.data;
					}
				});
		}
	}

	// Field: Findback
	bindFindbackAccountField = (event: any) => {
		this.findbackAccountField = event.target.value;
	}

	checkFindbackAccountField = () => {
		this.findbackAccountFieldValid = true;
	}

	bindFindbackPasswordField = (event: any) => {
		this.findbackPasswordField = event.target.value;
	}

	checkFindbackPasswordField = () => {
		// 判断栏位内容是否符合条件
		if (this.findbackPasswordField.length == 0) {
			this.findbackPasswordFieldValid = true;
		} else if (this.findbackPasswordField.length < 6 || this.findbackPasswordField.length > 20) {
			this.findbackPasswordFieldValid = false;
			this.findbackPasswordFieldTip = `密码长度需为6-20位，您提供了${this.findbackPasswordField.length}位 [○･｀Д´･ ○]！`;
		} else if (!/^[0-9a-zA-Z\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]*$/.test(this.findbackPasswordField)) {
			this.findbackPasswordFieldValid = false;
			this.findbackPasswordFieldTip = `密码只能由英文字母、英文符号与数字组成 [○･｀Д´･ ○]！`;
		} else {
			this.findbackPasswordFieldValid = true;
		}
		// 为符合条件的情况修改提示文字
		if (this.findbackPasswordFieldValid) {
			this.findbackPasswordFieldTip = '长度为6-20位，可由英文字母、英文标点符号与数字组成';
		}
	}

	bindFindbackQQField = (event: any) => {
		this.findbackQQField = event.target.value;
	}

	checkFindbackQQField = () => {
		this.findbackQQFieldValid = true;
	}

	bindFindbackVerificationField = (event: any) => {
		this.findbackVerificationField = event.target.value;
	}

	checkFindbackVerificationField = () => {
		this.findbackVerificationFieldValid = true;
	}

	bindFindbackCaptchaField = (event: any) => {
		this.findbackCaptchaField = String(event.target.value).toUpperCase();
	}

	clearFindbackCaptchaField = () => {
		this.findbackCaptchaField = '';
	}

	checkFindbackCaptchaField = () => {
		this.findbackCaptchaFieldValid = true;
	}

	updateFindbackCaptchaCode = (code: string) => {
		this.findbackCaptchaCode = code.toUpperCase();
	}

	findbackFinalCheck = () => {
		this.findbackErrorMessage = '';
		let available = true;
		if (this.findbackAccountField.length == 0 || this.findbackPasswordField.length == 0 || this.findbackQQField.length == 0 || this.findbackVerificationField.length == 0 || this.findbackCaptchaField.length == 0) {
			available = false;
			if (this.findbackAccountField.length == 0) {
				this.findbackAccountFieldValid = false;
			}
			if (this.findbackPasswordField.length == 0) {
				this.findbackPasswordFieldValid = false;
			}
			if (this.findbackQQField.length == 0) {
				this.findbackQQFieldValid = false;
			}
			if (this.findbackVerificationField.length == 0) {
				this.findbackVerificationFieldValid = false;
			}
			if (this.findbackCaptchaField.length == 0) {
				this.findbackCaptchaFieldValid = false;
			}
			this.findbackErrorMessage = '所有栏位都为必填栏位，已为您高亮显示空栏位';
		} else if (!this.findbackPasswordFieldValid) {
			available = false;
			this.findbackErrorMessage = '新密码不符合密码格式要求';
		} else if (this.findbackCaptchaField != this.findbackCaptchaCode) {
			available = false;
			this.findbackErrorMessage = '验证码不正确，已为您更换新的验证码，请重新输入';
		} else if (
			this.findbackAccountField.length < 6 ||
			this.findbackAccountField.length > 16 ||
			!/^[a-zA-Z][0-9a-zA-Z]{5,15}$/.test(this.findbackAccountField)
		) {
			available = false;
			this.findbackErrorMessage = '账号不存在';
		} else if (
			this.findbackQQField.length > 20 ||
			!/^[0-9]+$/.test(this.findbackQQField)
		) {
			available = false;
			this.findbackErrorMessage = 'QQ账号不正确';
		} else if (!/^[0-9]{6}$/.test(this.findbackVerificationField)) {
			available = false;
			this.findbackErrorMessage = '您需要先向自助客户支持人员申请认证码';
		}
		// 重置验证码
		this.findbackCaptchaField = '';
		this.updateFindbackCaptchaCode(generateCaptchaCode('findback-captcha-image'));
		// 如果所有检测通过，则向服务器发起请求
		if (available) {
			axios.post(`${config.SERVER_API_URL_PREFIX}/auth/findback`, {
				account: this.findbackAccountField,
				password: this.findbackPasswordField,
				qq: this.findbackQQField,
				verificationCode: this.findbackVerificationField
			})
				.then(response => {
					MainStore.updateLoaderLoading(true, '更新中', `正在为您更新密码`);
					setTimeout(() => {
						MainStore.updateLoaderLoading(false, '完成', `您的登录密码已更新完成，正在将您带到登录页面`);
						this.resetAll();
						this.updateAuthOpen(true);
					}, 1500);
				})
				.catch(error => {
					if (error.code == 'ERR_NETWORK') {
						this.findbackErrorMessage = '您的网络连接可能断开了或服务器未启动';
					} else {
						this.findbackErrorMessage = error.response.data;
					}
				});
		}
	}
}

export default new Authentication();