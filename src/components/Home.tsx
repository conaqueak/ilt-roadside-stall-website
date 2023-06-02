import * as React from 'react';
import { observer } from 'mobx-react';

import config from '../../config.json';

export default observer(function Home(props: any) {
	React.useEffect(() => {
		document.title = `首页${config.PAGE_TITLE_SUFFIX}`;
	}, []);

	return (
		<div id="component-home">
			<div className="header">
				<div className="container">
					<img src="https://oss.coinaqrs.com/ffxivasset/199901_hr1.png" />
					<div className="text">
						<h1>凍檸茶路边摊</h1>
						<h2>为所有八类能工巧匠量身打造独具匠心的理符任务直升包/职业任务道具包</h2>
						<h3>※ 由于店铺规模有限，本店目前仅面向国服三区猫小胖大区提供服务。</h3>
						<h3>※ 本店仅支持使用游戏内货币 —— 金币 进行支付，杜绝真实货币交易。</h3>
					</div>
				</div>
				<div className="ads">
					<div className="container">
						加入成为会员，每笔订单可获订单实际价格3%同等数量积分，每1点积分可在未来的交易中抵扣1金币！
					</div>
				</div>
			</div>
			<div className="body">
				<div className="container">
					<div className="box_1">
						<div className="image">
							<div className="container">
								<div className="first_line">
									<img src="https://oss.coinaqrs.com/ffxivasset/062108_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/062109_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/062110_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/062111_hr1.png" />
								</div>
								<div className="second_line">
									<img src="https://oss.coinaqrs.com/ffxivasset/062112_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/062113_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/062114_hr1.png" />
									<img src="https://oss.coinaqrs.com/ffxivasset/062115_hr1.png" />
								</div>
							</div>
						</div>
						<div className="description">
							<h1>任意职业&nbsp;&nbsp;任意等级</h1>
							<p>本店服务适用于任何职业，任何等级。</p>
							<p>※ 任何职业指所有能工巧匠职业。</p>
							<p>※ 产品适用等级包括但不仅限于1-90、1-80、30-80、30-90、80-90级。</p>
						</div>
					</div>
					<div className="box_2">
						<div className="description">
							<h1>理符任务&nbsp;&nbsp;职业任务</h1>
							<p>依照本店指引单独选购您所需要独立包，或是选购组合包。</p>
							<p>※ 组合包是指将理符任务与职业任务同时进行以降低理符限额消耗的产品类型。</p>
							<p>※ 可交易职业任务道具的最高等级为60级，60级以后的任务需要您亲自完成。</p>
						</div>
						<div className="image">
							<img src="https://oss.coinaqrs.com/ffxivasset/071241_hr1.png" />
							<img src="https://oss.coinaqrs.com/ffxivasset/071245_hr1.png" />
							<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
							<img src="https://oss.coinaqrs.com/ffxivasset/071345_hr1.png" />
						</div>
					</div>
					<div className="box_3">
						<div className="image">
							<img src="https://oss.coinaqrs.com/ffxivasset/199010_hr1.png" />
							<img src="https://oss.coinaqrs.com/ffxivasset/199005_hr1.png" />
						</div>
						<div className="description">
							<h1>数据准确&nbsp;&nbsp;路线详细</h1>
							<p>配套提供详细的任务执行路线表，其中包含等级、任务名称与坐标等。</p>
							<p>※ 您可以在完成支付后在订单查询页面查看配套的任务执行路线表。</p>
						</div>
					</div>
					<div className="box_4">
						<div className="description">
							<h1>极速物流&nbsp;&nbsp;送货上门</h1>
							<p>免费提供送货上门服务，直达指定服务器三大主城。</p>
							<p>※ 支持运送至三大主城的以太之光广场、旅行莫古力或综合贸易店处。</p>
						</div>
						<div className="image">
							<img src="https://oss.coinaqrs.com/ffxivasset/061691_hr1.png" />
							<img src="https://oss.coinaqrs.com/ffxivasset/061692_hr1.png" />
							<img src="https://oss.coinaqrs.com/ffxivasset/061693_hr1.png" />
						</div>
					</div>
					<div className="box_5">
						<div className="image">
							<img src="https://oss.coinaqrs.com/ffxivasset/100983_hr1.png" />
						</div>
						<div className="description">
							<h1>深度定制&nbsp;&nbsp;匠心锻造</h1>
							<p>考虑到任何会影响实际执行的因素，只为量身定制最适合的方案。</p>
							<p>※ 在确认订单时，您可以选择对已有经验值、挑战笔记进度等内容进行细节设定。</p>
							<p>※ 当然，您也可以选择忽略这些细节选项，方案会自动进行自适应调整。</p>
							<p>※ 但请您留意，若忽略某些细节选项，可能无法得出效率最佳方案。</p>
						</div>
					</div>
					<div className="box_6">
						<div className="description">
							<h1>任何时候&nbsp;&nbsp;自然体贴</h1>
							<p>本店提供完善的售前与售后客户支持服务，尽可能地提供力所能及的帮助。</p>
							<p>※ 另外，您也可以通过QQ向24小时在线的自助客户支持机器人取得帮助。</p>
						</div>
						<div className="image">
							<img src="https://oss.coinaqrs.com/ffxivasset/061661_hr1.png" />
							<img src="https://oss.coinaqrs.com/ffxivasset/061665_hr1.png" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
});