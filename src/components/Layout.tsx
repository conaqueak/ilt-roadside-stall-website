import * as React from 'react';
import { observer } from 'mobx-react';
import { Outlet } from 'react-router-dom';

import Navigation from './Navigation';
import Footer from './Footer';

export default observer(function Layout(props: any) {
	return (
		<>
			<Navigation />
			<Outlet />
			<Footer />
		</>
	);
});