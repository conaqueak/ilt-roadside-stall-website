import * as React from 'react';
import { observer } from 'mobx-react';

import AuthenticationStore from '../store/Authentication';

import generateCaptchaCode from '../utils/captchaCode';

export default observer(function Authentication(props: any) {
	React.useEffect(() => {
		AuthenticationStore.updateRegisterCaptchaCode(generateCaptchaCode('register-captcha-image'));
		AuthenticationStore.updateLoginCaptchaCode(generateCaptchaCode('login-captcha-image'));
		AuthenticationStore.updateFindbackCaptchaCode(generateCaptchaCode('findback-captcha-image'));
	}, []);

	return (
		<div className={`background-board ${AuthenticationStore.authOpen ? '' : 'hide'}`}>
			<img className={`register-image ${AuthenticationStore.authMode == 'register' ? '' : 'hide'}`} src="https://oss.coinaqrs.com/ffxiv/image/website/authentication_left.jpg" />
			<img className={`login-image ${AuthenticationStore.authMode == 'login' || AuthenticationStore.authMode == 'findback' ? '' : 'hide'}`} src="https://oss.coinaqrs.com/ffxiv/image/website/authentication_right.jpg" />
			<div className={`register-board ${AuthenticationStore.authMode == 'register' ? '' : 'hide'}`}>
				<span className="close-button iconfont-x" onClick={() => { AuthenticationStore.updateAuthOpen(false) }}></span>
				<div className="input-chunk">
					<div className="input-group">
						<div className="prefix"><span className="iconfont-person-vcard-fill" /><h1>账号</h1></div>
						<input type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.registerAccountFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'register' ? false : true} value={AuthenticationStore.registerAccountField} onChange={event => { AuthenticationStore.bindRegisterAccountField(event) }} onBlur={() => { AuthenticationStore.checkRegisterAccountField() }} />
					</div>
					<p className="tips" style={{ color: AuthenticationStore.registerAccountFieldValid ? '' : 'red' }}>{AuthenticationStore.registerAccountFieldTip}</p>
					<div className="input-group">
						<div className="prefix"><span className="iconfont-password" /><h1>密码</h1></div>
						<input className="password-input" type={AuthenticationStore.passwordDisplay ? 'text' : 'password'} spellCheck={false} style={{ borderColor: AuthenticationStore.registerPasswordFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'register' ? false : true} value={AuthenticationStore.registerPasswordField} onChange={event => { AuthenticationStore.bindRegisterPasswordField(event) }} onBlur={() => { AuthenticationStore.checkRegisterPasswordField() }} />
						<div className="suffix"><span className={`iconfont-eye${AuthenticationStore.passwordDisplay ? '' : '-slash'}`} onClick={() => { AuthenticationStore.updatePasswordDisplay() }} /></div>
					</div>
					<p className="tips" style={{ color: AuthenticationStore.registerPasswordFieldValid ? '' : 'red' }}>{AuthenticationStore.registerPasswordFieldTip}</p>
					<div className="input-group-horizon">
						<div className="input-group qq-input-group">
							<div className="prefix"><span className="iconfont-tencent-qq" /><h1>QQ</h1></div>
							<input type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.registerQQFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'register' ? false : true} value={AuthenticationStore.registerQQField} onChange={event => { AuthenticationStore.bindRegisterQQField(event) }} onBlur={() => { AuthenticationStore.checkRegisterQQField() }} />
						</div>
						<div className="input-group verification-input-group">
							<div className="prefix"><span className="iconfont-key" /><h1>认证码</h1></div>
							<input className="captcha-input" type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.registerVerificationFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'register' ? false : true} value={AuthenticationStore.registerVerificationField} onChange={event => { AuthenticationStore.bindRegisterVerificationField(event) }} onBlur={() => { AuthenticationStore.checkRegisterVerificationField() }} />
						</div>
					</div>
					<p className="tips" style={{ color: AuthenticationStore.registerQQFieldValid ? '' : 'red' }}>{AuthenticationStore.registerQQFieldTip}</p>
					<div className="input-group-horizon">
						<div className="input-group captcha-input-group">
							<div className="prefix"><span className="iconfont-shield" /><h1>验证码</h1></div>
							<input className="captcha-input" type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.registerCaptchaFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'register' ? false : true} value={AuthenticationStore.registerCaptchaField} onChange={event => { AuthenticationStore.bindRegisterCaptchaField(event) }} onBlur={() => { AuthenticationStore.checkRegisterCaptchaField() }} />
						</div>
						<canvas id="register-captcha-image" className="captcha-code"></canvas>
						<button className="refresh-captcha-button" onClick={() => { AuthenticationStore.updateRegisterCaptchaCode(generateCaptchaCode('register-captcha-image')); AuthenticationStore.clearRegisterCaptchaField() }}><span className="iconfont-arrow-clockwise" /></button>
					</div>
				</div>
				<div className="error-message">{AuthenticationStore.registerErrorMessage}</div>
				<button className="register-button" disabled={AuthenticationStore.authMode == 'register' ? false : true} onClick={() => { AuthenticationStore.registerFinalCheck() }}><span className="iconfont-user-plus" />注册</button>
				<div className="line-group">
					<p>已有账号？立即登录！</p>
					<div className="line"></div>
				</div>
				<button onClick={() => { AuthenticationStore.updateAuthMode('login') }} disabled={AuthenticationStore.authMode == 'register' ? false : true}><span className="iconfont-log-in" />前去登录</button>
			</div>
			<div className={`login-board ${AuthenticationStore.authMode == 'login' ? '' : 'hide'}`}>
				<span className="close-button iconfont-x" onClick={() => { AuthenticationStore.updateAuthOpen(false) }} />
				<img src="https://oss.coinaqrs.com/ffxivasset/076392_hr1.png" />
				<div className="input-chunk">
					<div className="input-group margin-bottom">
						<div className="prefix"><span className="iconfont-person-vcard-fill" /><h1>账号</h1></div>
						<input type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.loginAccountFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'login' ? false : true} value={AuthenticationStore.loginAccountField} onChange={event => { AuthenticationStore.bindLoginAccountField(event) }} onBlur={() => { AuthenticationStore.checkLoginAccountField() }} />
					</div>
					<div className="input-group">
						<div className="prefix"><span className="iconfont-password" /><h1>密码</h1></div>
						<input className="password-input" type={AuthenticationStore.passwordDisplay ? 'text' : 'password'} spellCheck={false} style={{ borderColor: AuthenticationStore.loginPasswordFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'login' ? false : true} value={AuthenticationStore.loginPasswordField} onChange={event => { AuthenticationStore.bindLoginPasswordField(event) }} onBlur={() => { AuthenticationStore.checkLoginPasswordField() }} />
						<div className="suffix"><span className={`iconfont-eye${AuthenticationStore.passwordDisplay ? '' : '-slash'}`} onClick={() => { AuthenticationStore.updatePasswordDisplay() }} /></div>
					</div>
					<div className="input-group-horizon">
						<div className="input-group captcha-input-group">
							<div className="prefix"><span className="iconfont-shield" /><h1>验证码</h1></div>
							<input className="captcha-input" type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.loginCaptchaFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'login' ? false : true} value={AuthenticationStore.loginCaptchaField} onChange={event => { AuthenticationStore.bindLoginCaptchaField(event) }} onBlur={() => { AuthenticationStore.checkLoginCaptchaField() }} />
						</div>
						<canvas id="login-captcha-image" className="captcha-code"></canvas>
						<button className="refresh-captcha-button" onClick={() => { AuthenticationStore.updateLoginCaptchaCode(generateCaptchaCode('login-captcha-image')); AuthenticationStore.clearLoginCaptchaField() }}><span className="iconfont-arrow-clockwise" /></button>
					</div>
				</div>
				<div className="error-message">{AuthenticationStore.loginErrorMessage}</div>
				<button className="login-button" disabled={AuthenticationStore.authMode == 'login' ? false : true} onClick={() => { AuthenticationStore.loginFinalCheck() }}><span className="iconfont-log-in" />登录</button>
				<div className="line-group">
					<p>没有账号？忘记密码？</p>
					<div className="line"></div>
				</div>
				<div className="button-group">
					<button onClick={() => { AuthenticationStore.updateAuthMode('register') }} disabled={AuthenticationStore.authMode == 'login' ? false : true}><span className="iconfont-user-plus" />前去注册</button>
					<button onClick={() => { AuthenticationStore.updateAuthMode('findback') }} disabled={AuthenticationStore.authMode == 'login' ? false : true}><span className="iconfont-key" />找回密码</button>
				</div>
			</div>
			<div className={`findback-board ${AuthenticationStore.authMode == 'findback' ? '' : 'hide'}`}>
				<span className="close-button iconfont-x" onClick={() => { AuthenticationStore.updateAuthOpen(false) }} />
				<div className="input-chunk">
					<div className="input-group">
						<div className="prefix"><span className="iconfont-person-vcard-fill" /><h1>账号</h1></div>
						<input type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.findbackAccountFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'findback' ? false : true} value={AuthenticationStore.findbackAccountField} onChange={event => { AuthenticationStore.bindFindbackAccountField(event) }} onBlur={() => { AuthenticationStore.checkFindbackAccountField() }} />
					</div>
					<p className="tips" style={{ color: AuthenticationStore.findbackAccountFieldValid ? '' : 'red' }}>{AuthenticationStore.findbackAccountFieldTip}</p>
					<div className="input-group">
						<div className="prefix"><span className="iconfont-password" /><h1>新密码</h1></div>
						<input className="password-input" type={AuthenticationStore.passwordDisplay ? 'text' : 'password'} spellCheck={false} style={{ borderColor: AuthenticationStore.findbackPasswordFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'findback' ? false : true} value={AuthenticationStore.findbackPasswordField} onChange={event => { AuthenticationStore.bindFindbackPasswordField(event) }} onBlur={() => { AuthenticationStore.checkFindbackPasswordField() }} />
						<div className="suffix"><span className={`iconfont-eye${AuthenticationStore.passwordDisplay ? '' : '-slash'}`} onClick={() => { AuthenticationStore.updatePasswordDisplay() }} /></div>
					</div>
					<p className="tips" style={{ color: AuthenticationStore.findbackPasswordFieldValid ? '' : 'red' }}>{AuthenticationStore.findbackPasswordFieldTip}</p>
					<div className="input-group-horizon">
						<div className="input-group qq-input-group">
							<div className="prefix"><span className="iconfont-tencent-qq" /><h1>QQ</h1></div>
							<input type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.findbackQQFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'findback' ? false : true} value={AuthenticationStore.findbackQQField} onChange={event => { AuthenticationStore.bindFindbackQQField(event) }} onBlur={() => { AuthenticationStore.checkFindbackQQField() }} />
						</div>
						<div className="input-group verification-input-group">
							<div className="prefix"><span className="iconfont-key" /><h1>认证码</h1></div>
							<input className="captcha-input" type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.findbackVerificationFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'findback' ? false : true} value={AuthenticationStore.findbackVerificationField} onChange={event => { AuthenticationStore.bindFindbackVerificationField(event) }} onBlur={() => { AuthenticationStore.checkFindbackVerificationField() }} />
						</div>
					</div>
					<p className="tips" style={{ color: AuthenticationStore.findbackQQFieldValid ? '' : 'red' }}>{AuthenticationStore.findbackQQFieldTip}</p>
					<div className="input-group-horizon">
						<div className="input-group captcha-input-group">
							<div className="prefix"><span className="iconfont-shield" /><h1>验证码</h1></div>
							<input className="captcha-input" type="text" spellCheck={false} style={{ borderColor: AuthenticationStore.findbackCaptchaFieldValid ? '' : 'red' }} disabled={AuthenticationStore.authMode == 'findback' ? false : true} value={AuthenticationStore.findbackCaptchaField} onChange={event => { AuthenticationStore.bindFindbackCaptchaField(event) }} onBlur={() => { AuthenticationStore.checkFindbackCaptchaField() }} />
						</div>
						<canvas id="findback-captcha-image" className="captcha-code"></canvas>
						<button className="refresh-captcha-button" onClick={() => { AuthenticationStore.updateFindbackCaptchaCode(generateCaptchaCode('findback-captcha-image')); AuthenticationStore.clearFindbackCaptchaField() }}><span className="iconfont-arrow-clockwise" /></button>
					</div>
				</div>
				<div className="error-message">{AuthenticationStore.findbackErrorMessage}</div>
				<button className="findback-button" disabled={AuthenticationStore.authMode == 'findback' ? false : true} onClick={() => { AuthenticationStore.findbackFinalCheck() }}><span className="iconfont-upload-cloud" />更新密码</button>
				<div className="line-group">
					<p>逝去的记忆突然苏醒？</p>
					<div className="line"></div>
				</div>
				<button onClick={() => { AuthenticationStore.updateAuthMode('login') }} disabled={AuthenticationStore.authMode == 'findback' ? false : true}><span className="iconfont-log-in" />前去登录</button>
			</div>
		</div>
	);
});