import * as React from 'react';
import {
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
	Route,
	Navigate
} from 'react-router-dom';
import { observer } from 'mobx-react';

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<div />}>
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