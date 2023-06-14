import * as React from 'react';
import { observer } from 'mobx-react';
import { Outlet } from 'react-router-dom';

import config from '../../config.json';

import ShoppingBagStore from '../store/ShoppingBag';

export default observer(function ShoppingBag(props: any) {
	React.useEffect(() => {
		document.title = `购物袋${config.PAGE_TITLE_SUFFIX}`;
	}, []);

	return (
		<div id="component-shopping-bag">
			<div className="header">
				<div className="container">
					<h1>想要的东西都挑好了吗？</h1>
					<h2>所有订单均可享受免费送货服务</h2>
				</div>
			</div>
			<div className="ads">
				<div className="container">
					加入成为会员，本订单可立即获得 {(ShoppingBagStore.productPriceSelected * 0.03).toLocaleString()} 点积分，每1点积分可在未来的交易中抵扣1金币！
				</div>
			</div>
			<Outlet />
		</div>
	);
});