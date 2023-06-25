import * as React from 'react';
import { observer } from 'mobx-react';
import { Outlet } from 'react-router-dom';

import config from '../../config.json';

export default observer(function Query(props: any) {
	React.useEffect(() => {
		document.title = `订单查询${config.PAGE_TITLE_SUFFIX}`;
	}, []);

	return (
		<div id="component-query">
			<div className="header">
				<div className="container">
					<h1><span className="iconfont-magnifier" />订单查询</h1>
					<h2>订单信息实时查询，随时随地掌握订单动态</h2>
				</div>
			</div>
			<div className="body">
				<div className="container">
					<Outlet />
				</div>
			</div>
		</div>
	);
});