import * as React from 'react';
import {
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
	Route,
	Navigate
} from 'react-router-dom';
import { observer } from 'mobx-react';

// Components: Layout
import Layout from './components/Layout';

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<Layout />}>
			<Route path="*" element={<Navigate to="/" />} />
			<Route path="/" element={<div />} />
		</Route>
	)
);

export default observer(function App(props: any) {
	return (
		<>
			<div className="app">
				<div />
			</div>
		</>
	);
});