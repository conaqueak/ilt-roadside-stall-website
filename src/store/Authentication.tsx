import { makeAutoObservable } from "mobx";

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
}

export default new Authentication();