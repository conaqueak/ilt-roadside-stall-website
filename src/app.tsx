import * as React from 'react';
import {
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
	Route,
	Navigate
} from 'react-router-dom';
import { observer } from 'mobx-react';

// MobX Store
import AuthenticationStore from './store/Authentication';

// Components
import Loader from './components/Loader';
import GoTop from './components/GoTop';
import Authentication from './components/Authentication';

// Components: Layout
import Layout from './components/Layout';

// Components: Home
import Home from './components/Home';

// Components: Profile
import Profile from './components/Profile';
import Profile_Update from './components/Profile/Update';

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<Layout />}>
			<Route path="*" element={<Navigate to="/" />} />
			<Route path="/" element={<Home />} />
			<Route path="/profile" element={<Profile />}>
				<Route path="/profile" element={<Navigate to="/profile/update" />} />
				<Route path="/profile/update" element={<Profile_Update />} />
				<Route path="/profile/point" element={<Profile_Update />} />
				<Route path="/profile/order" element={<Profile_Update />} />
			</Route>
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
			<div id="full-screen-authentication" className={`${AuthenticationStore.authOpen ? '' : 'hide'}`}>
				<Authentication />
			</div>
		</>
	);
});