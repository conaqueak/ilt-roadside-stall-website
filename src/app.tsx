import * as React from 'react';
import {
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
	Route,
	Navigate
} from 'react-router-dom';
import { observer } from 'mobx-react';

import { getJWTDecodedFromLocalStorage } from './utils/localStorage';

// MobX Store
import MainStore from './store/Main';
import AuthenticationStore from './store/Authentication';
import ProfileStore from './store/Profile';
import DatasetStore from './store/Dataset';
import ShoppingBagStore from './store/ShoppingBag';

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

// Components: Buy
import Buy from './components/Buy';
import Buy_PackageSelection from './components/Buy/PackageSelection';
import Buy_Leve from './components/Buy/Leve';
import Buy_Job from './components/Buy/Job';
import Buy_LeveAndJob from './components/Buy/LeveAndJob';
import Buy_AddToBag from './components/Buy/AddToBag';

// Components: Shopping Bag
import ShoppingBag from './components/ShoppingBag';
import ShoppingBag_Bag from './components/ShoppingBag/Bag';
import ShoppingBag_Checkout from './components/ShoppingBag/Checkout';

// Components: Query
import Query from './components/Query';
import Query_Search from './components/Query/Search';
import Query_Order from './components/Query/Order';
import Query_Product from './components/Query/Product';

// Components: Calculator
import Calculator from './components/Calculator';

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
			<Route path="/buy" element={<Buy />}>
				<Route path="/buy" element={<Buy_PackageSelection />} />
				<Route path="/buy/leve" element={<Buy_Leve />} />
				<Route path="/buy/leve/preset/:level" element={<Buy_AddToBag />} />
				<Route path="/buy/leve/customization" element={<Buy_AddToBag />} />
				<Route path="/buy/job" element={<Buy_Job />} />
				<Route path="/buy/job/preset/:level" element={<Buy_AddToBag />} />
				<Route path="/buy/job/customization" element={<Buy_AddToBag />} />
				<Route path="/buy/leve-and-job" element={<Buy_LeveAndJob />} />
				<Route path="/buy/leve-and-job/preset/:level" element={<Buy_AddToBag />} />
				<Route path="/buy/leve-and-job/customization" element={<Buy_AddToBag />} />
			</Route>
			<Route path="/shopping-bag" element={<ShoppingBag />}>
				<Route path="/shopping-bag" element={<ShoppingBag_Bag />} />
				<Route path="/shopping-bag/checkout" element={<ShoppingBag_Checkout />} />
			</Route>
			<Route path="/query" element={<Query />}>
				<Route path="/query" element={<Query_Search />} />
				<Route path="/query/:order" element={<Query_Order />} />
				<Route path="/query/:order/:product" element={<Query_Product />} />
			</Route>
			<Route path="/calculator" element={<Calculator />} />
		</Route>
	)
);

export default observer(function App(props: any) {
	React.useEffect(() => {
		const async = async () => {
			// 获取数据集内容
			await DatasetStore.requestAllDataset();
			// 更新购物袋中的订单数量
			ShoppingBagStore.updateProductList();
			// 如果 LocalStorage 中存在 token，则获取 token
			const jwtDecoded: any = getJWTDecodedFromLocalStorage();
			if (jwtDecoded != null) ProfileStore.updateLatestProfile();
			// 网页加载完成
			MainStore.updateLoaderLoading(false, '一切准备就绪', '即将为您呈现');
		}
		async();
	}, []);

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