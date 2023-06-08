import * as React from 'react';
import { observer } from 'mobx-react';
import { Outlet } from 'react-router-dom';

import config from '../../config.json';

export default observer(function Order(props: any) {
	React.useEffect(() => {
		document.title = `购买${config.PAGE_TITLE_SUFFIX}`;
	}, []);

	return (
		<div id="component-buy">
			<Outlet />
		</div>
	);
});