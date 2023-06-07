import * as React from 'react';
import { observer } from 'mobx-react';
import { Outlet, Link } from 'react-router-dom';

import config from '../../config.json';

import ProfileStore from '../store/Profile';

export default observer(function Profile(props: any) {
	React.useEffect(() => {
		ProfileStore.resetAll();
		document.title = `个人信息${config.PAGE_TITLE_SUFFIX}`;
	}, []);

	return (
		<div id="component-profile">
			<div className="header">
				<div className="container">
					<h1>{ProfileStore.latestProfile.name}</h1>
				</div>
			</div>
			<div className="body">
				<div className="container">
					<div className="classification">
						<ul>
							<Link to="/profile/update"><li>信息变更</li></Link>
							<Link to="/profile/point"><li>积分记录</li></Link>
							<Link to="/profile/order"><li>订单记录</li></Link>
						</ul>
					</div>
					<div className="line" />
					<div className="content">
						<Outlet />
					</div>
				</div>
			</div>
		</div>
	);
});