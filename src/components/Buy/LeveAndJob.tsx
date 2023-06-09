import * as React from 'react';
import { observer } from 'mobx-react';
import { Link } from 'react-router-dom';

export default observer(function LeveAndJob(props: any) {
	return (
		<div className="leve_and_job">
			<div className="header">
				<div className="container">
					<h1>已提前为您准备了预设方案</h1>
					<h2>如果您有特殊需求，请选择定制方案</h2>
				</div>
			</div>
			<div className="body">
				<div className="container">
					<div className="preset">
						<h1>预设方案</h1>
						<Link to="./preset/80-90" className="card">
							<div className="icon">
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
								<p>+</p>
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
							</div>
							<div className="description">
								<h1>理符任务 + 职业任务</h1>
								<h2>80→90级预设方案</h2>
							</div>
						</Link>
						<Link to="./preset/30-90" className="card">
							<div className="icon">
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
								<p>+</p>
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
							</div>
							<div className="description">
								<h1>理符任务 + 职业任务</h1>
								<h2>30→90级预设方案</h2>
							</div>
						</Link>
						<Link to="./preset/30-80" className="card">
							<div className="icon">
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
								<p>+</p>
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
							</div>
							<div className="description">
								<h1>理符任务 + 职业任务</h1>
								<h2>30→80级预设方案</h2>
							</div>
						</Link>
						<Link to="./preset/1-90" className="card">
							<div className="icon">
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
								<p>+</p>
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
							</div>
							<div className="description">
								<h1>理符任务 + 职业任务</h1>
								<h2>1→90级预设方案</h2>
							</div>
						</Link>
						<Link to="./preset/1-80" className="card">
							<div className="icon">
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
								<p>+</p>
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
							</div>
							<div className="description">
								<h1>理符任务 + 职业任务</h1>
								<h2>1→80级预设方案</h2>
							</div>
						</Link>
					</div>
					<div className="line"></div>
					<div className="customization">
						<h1>定制方案</h1>
						<Link to="./customization" className="card">
							<div className="icon">
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
								<p>+</p>
								<div className="icon_group">
									<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/060996_hr1.png" />
								</div>
							</div>
							<div className="description">
								<h1>理符任务 + 职业任务</h1>
								<h2>定制方案</h2>
							</div>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
});