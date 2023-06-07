import * as React from 'react';
import { observer } from 'mobx-react';

import ProfileStore from '../../store/Profile';

export default observer(function Update(props: any) {
	React.useEffect(() => {
		ProfileStore.requestProfileInformation();
	}, []);

	return (
		<div className="update">
			<div className="update-name">
				<div className="title">
					<span className="iconfont-edit" />
					<h1>修改名称</h1>
				</div>
				<div className="content">
					<div>
						<h1>当前名称</h1>
						<p>{ProfileStore.latestProfile.name}</p>
					</div>
					<div>
						<h1>新名称</h1>
						<input type="text" spellCheck={false} value={ProfileStore.newNameField} style={{ borderBottom: `${ProfileStore.newNameFieldValid ? '' : '1px solid red'}` }} onChange={event => { ProfileStore.bindNewNameField(event) }} onBlur={() => { ProfileStore.checkNewNameField() }} />
					</div>
					<p className="tip" style={{ color: `${ProfileStore.newNameFieldValid ? '' : 'red'}` }}>{ProfileStore.changeNameTip}</p>
				</div>
			</div>
			<div className="line" />
			<div className="update-account">
				<div className="title">
					<span className="iconfont-edit" />
					<h1>修改账号</h1>
				</div>
				<div className="content">
					<div>
						<h1>当前账号</h1>
						<p>{ProfileStore.latestProfile.account}</p>
					</div>
					<div>
						<h1>新账号</h1>
						<input type="text" spellCheck={false} value={ProfileStore.newAccountField} style={{ borderBottom: `${ProfileStore.newAccountFieldValid ? '' : '1px solid red'}` }} onChange={event => { ProfileStore.bindNewAccountField(event) }} onBlur={() => { ProfileStore.checkNewAccountField() }} />
					</div>
					<p className="tip" style={{ color: `${ProfileStore.newAccountFieldValid ? '' : 'red'}` }}>{ProfileStore.changeAccountTip}</p>
				</div>
			</div>
			<div className="line" />
			<div className="update-password">
				<div className="title">
					<span className="iconfont-edit" />
					<h1>修改密码</h1>
				</div>
				<div className="content">
					<div>
						<h1>新密码</h1>
						<div className="input-group">
							<input className="password-input" type={ProfileStore.passwordDisplay ? 'text' : 'password'} spellCheck={false} value={ProfileStore.newPasswordField} style={{ borderBottom: `${ProfileStore.newPasswordFieldValid ? '' : '1px solid red'}` }} onChange={event => { ProfileStore.bindNewPasswordField(event) }} onBlur={() => { ProfileStore.checkNewPasswordField() }} />
							<div className="suffix">
								<span className={`iconfont-eye${ProfileStore.passwordDisplay ? '' : '-slash'}`} onClick={() => { ProfileStore.updatePasswordDisplay() }} />
							</div>
						</div>
					</div>
					<p className="tip" style={{ color: `${ProfileStore.newPasswordFieldValid ? '' : 'red'}` }}>{ProfileStore.changePasswordTip}</p>
				</div>
			</div>
			<div className="line" />
			<div className="update-qq">
				<div className="title">
					<span className="iconfont-edit" />
					<h1>修改绑定QQ</h1>
				</div>
				<div className="content">
					<div>
						<h1>当前绑定QQ</h1>
						<p>{ProfileStore.latestProfile.qq}</p>
					</div>
					<div>
						<h1>新QQ</h1>
						<input type="text" spellCheck={false} value={ProfileStore.newQQField} style={{ borderBottom: `${ProfileStore.newQQFieldValid ? '' : '1px solid red'}` }} onChange={event => { ProfileStore.bindNewQQField(event) }} onBlur={() => { ProfileStore.checkNewQQField() }} />
					</div>
					<div>
						<h1>新认证码</h1>
						<input type="text" spellCheck={false} value={ProfileStore.newVerificationField} onChange={event => { ProfileStore.bindNewVerificationField(event) }} />
					</div>
					<p className="tip" style={{ color: `${ProfileStore.newQQFieldValid ? '' : 'red'}` }}>{ProfileStore.changeQQTip}</p>
				</div>
			</div>
			<div className="line" />
			<div className="apply">
				<p style={{ color: ProfileStore.applyResponseType == 'success' ? 'green' : 'red' }}>{ProfileStore.applyResponseMessage}</p>
				<button onClick={() => { ProfileStore.applyFinalCheck() }}>保存并更新</button>
			</div>
		</div>
	);
});