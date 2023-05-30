import * as React from 'react';
import { observer } from 'mobx-react';
import { Link, useNavigate } from 'react-router-dom';

import MainStore from '../store/Main';
import AuthenticationStore from '../store/Authentication';
import ProfileStore from '../store/Profile';
import VariableStore from '../store/Variable';
import ShoppingBagStore from '../store/ShoppingBag';

export default observer(function Navigation(props: any) {
	const navigate = useNavigate();

	React.useEffect(() => {
		VariableStore.openingStatusUpdate();
	}, []);

	function logout() {
		MainStore.updateLoaderLoading(true, '登出中', '正在为您登出网站，请稍候');
		setTimeout(() => {
			MainStore.updateLoaderLoading(false, '已登出', `已为您完成登出操作`);
			localStorage.removeItem('token');
			ProfileStore.clearLatestProfile();
			navigate('/');
			window.scroll(0, 0);
		}, 1500);
	}

	function conditionalRendering() {
		if (ProfileStore.latestProfile == null) {
			return (
				<>
					<li onClick={() => { AuthenticationStore.updateAuthMode('login'); AuthenticationStore.updateAuthOpen(true); }}><span className="iconfont-log-in" />会员登录</li>
					<li onClick={() => { AuthenticationStore.updateAuthMode('register'); AuthenticationStore.updateAuthOpen(true); }}><span className="iconfont-user-plus" />成为会员</li>
				</>
			);
		} else if (ProfileStore.latestAccessPermission.includes('0')) {
			return (
				<>
					<Link to="/profile"><li><span className="iconfont-person-circle" />{ProfileStore.latestProfile.name}</li></Link>
					<Link to="/calculator"><li><span className="iconfont-calculator" />计算器</li></Link>
					<Link to="/management"><li><span className="iconfont-terminal" />后台管理</li></Link>
					<li onClick={() => { logout() }}><span className="iconfont-log-out" />登出</li>
				</>
			);
		} else if (ProfileStore.latestAccessPermission.includes('0')) {
			return (
				<>
					<Link to="/profile"><li><span className="iconfont-person-circle" />{ProfileStore.latestProfile.name}</li></Link>
					<Link to="/calculator"><li><span className="iconfont-calculator" />计算器</li></Link>
					<li onClick={() => { logout() }}><span className="iconfont-log-out" />登出</li>
				</>
			);
		} else {
			return (
				<>
					<Link to="/profile"><li><span className="iconfont-person-circle" />{ProfileStore.latestProfile.name}</li></Link>
					<li onClick={() => { logout() }}><span className="iconfont-log-out" />登出</li>
				</>
			);
		}
	}

	return (
		<div id="component-navigation">
			<div className="container">
				<div className="ul_container">
					<img src="https://oss.coinaqrs.com/ffxiv/image/website/ffxiv_logo.png" className="logo" />
					<ul>
						<Link to="/"><li><span className="iconfont-shop" />首页</li></Link>
						<Link to="/buy"><li><span className="iconfont-cart" />购买</li></Link>
						<Link to="/query"><li><span className="iconfont-magnifier" />订单查询</li></Link>
					</ul>
				</div>
				{VariableStore.openingStatus ? <div className="opening_status opening">店铺营业中 OPENING</div> : <div className="opening_status closed">店铺休息中 CLOSED</div>}
				<div className="ul_container">
					<ul>
						<Link to="/shopping-bag"><li className="shoppingBag"><span className="iconfont-shopping-bag" />购物袋<div className="order-amount-display">{ShoppingBagStore.productList.length}</div></li></Link>
						{conditionalRendering()}
					</ul>
				</div>
			</div>
		</div>
	);
});