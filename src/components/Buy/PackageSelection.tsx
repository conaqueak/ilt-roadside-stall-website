import * as React from 'react';
import { observer } from 'mobx-react';
import { Link } from 'react-router-dom';

export default observer(function PackageSelection(props: any) {
	return (
		<div className="package_selection">
			<div className="header">
				<div className="container">
					<h1>挑选一件商品</h1>
				</div>
			</div>
			<div className="body">
				<div className="container">
					<Link to="./leve" className="card">
						<div className="icon">
							<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
						</div>
						<div className="description">
							<h1>理符任务独立包</h1>
							<p>以独立方案购买理符任务道具</p>
							<p>适用于单独进行理符任务的计划</p>
						</div>
					</Link>
					<Link to="./job" className="card">
						<div className="icon">
							<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
						</div>
						<div className="description">
							<h1>职业任务独立包</h1>
							<p>以独立方案购买职业任务道具</p>
							<p>适用于单独进行职业任务的计划</p>
						</div>
					</Link>
					<Link to="./leve-and-job" className="card">
						<div className="icon">
							<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
							<p>+</p>
							<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
						</div>
						<div className="description">
							<h1>理符/职业任务组合包</h1>
							<p>以组合方案购买理符/职业任务道具</p>
							<p>适用于同时进行理符任务和职业任务的计划</p>
						</div>
					</Link>
				</div>
			</div>
		</div>
	);
});