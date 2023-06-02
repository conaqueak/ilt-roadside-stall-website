import * as React from 'react';
import {
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
	Route,
	Navigate
} from 'react-router-dom';
import { observer } from 'mobx-react';

// Components
import Loader from './components/Loader';
import GoTop from './components/GoTop';

// Components: Layout
import Layout from './components/Layout';

// Components: Home
import Home from './components/Home';

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<Layout />}>
			<Route path="*" element={<Navigate to="/" />} />
			<Route path="/" element={<Home />} />
		</Route>
	)
);

export default observer(function App(props: any) {
	return (
		<>
			<div className="app">
				<div />
			</div>
			<GoTop />
			<div id="full-screen-loader" className="loading">
				<Loader />
			</div>
		</>
	);
});