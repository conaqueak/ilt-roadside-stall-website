import * as React from 'react';
import { observer } from 'mobx-react';
import { useNavigate } from 'react-router-dom';

import QueryStore from '../../store/Query';

export default observer(function Query(props: any) {
	const [firstRender, setFirstRender] = React.useState(true);
	const navigate = useNavigate();

	React.useEffect(() => {
		setFirstRender(false);

	}, []);

	// 页面跳转逻辑
	React.useEffect(() => {
		if (!firstRender) {
			navigate(QueryStore.url);
			window.scroll(0, 0);
		}
	}, [QueryStore.navigateTrigger]);

	return (
		<div className="search">
			<div className="search-input-group">
				<div className="icon"><span className="iconfont-magnifier" /></div>
				<input type="text" placeholder="输入完整订单号进行搜索" value={QueryStore.searchValue} onChange={event => { QueryStore.bindSearchValue(event) }} />
				<button onClick={() => { QueryStore.searchOrder() }}>搜索订单</button>
			</div>
			<div className="tip-message">{QueryStore.searchTipMessage}</div>
		</div>
	);
});