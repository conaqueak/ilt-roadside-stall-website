import * as React from 'react';
import { observer } from 'mobx-react';
import { Outlet } from 'react-router-dom';

export default observer(function Layout(props: any) {
	return (
		<>
			<Outlet />
		</>
	);
});