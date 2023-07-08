import * as React from 'react';
import { observer } from 'mobx-react';

import variable from '../../../variable.json';

import * as dateFormat from '../../utils/dateFormat';

import CalculatorStore from '../../store/Calculator';

const collectOptionReference = variable.COLLECT_OPTION_REFERENCE;

export default observer(function Selection(props: any) {
	React.useEffect(() => {
		CalculatorStore.updateSelectionSearchResult();
	}, []);

	function generateResult() {
		let view: Array<any> = [];
		for (let i in CalculatorStore.selectionSearchResult) {
			let collectOption;
			for (let j in collectOptionReference) {
				if (String(CalculatorStore.selectionSearchResult[i].collect_options).toLowerCase() == collectOptionReference[j][0].toLowerCase()) {
					collectOption = collectOptionReference[j][1];
					break;
				}
			}
			let creationTime = dateFormat.format(new Date(CalculatorStore.selectionSearchResult[i].creation_time));
			let productListView = [];
			for (let k in CalculatorStore.selectionSearchResult[i].productList) {
				productListView.push(
					<li className="product-list-item">
						<div>
							<h1>产品号</h1>
							<p>{CalculatorStore.selectionSearchResult[i].productList[k].product_id}</p>
						</div>
						<div>
							<h1>价格</h1>
							<p>{CalculatorStore.selectionSearchResult[i].productList[k].price.toLocaleString()}</p>
						</div>
						<div>
							<h1>名称</h1>
							<p>{CalculatorStore.selectionSearchResult[i].productList[k].name}</p>
						</div>
						<div>
							<h1>描述</h1>
							<p>{CalculatorStore.selectionSearchResult[i].productList[k].description}</p>
						</div>
						<div>
							<h1>状态代码</h1>
							<p>{CalculatorStore.selectionSearchResult[i].productList[k].product_status}</p>
						</div>
						<div onClick={() => { CalculatorStore.generateScheduleForOrder(CalculatorStore.selectionSearchResult[i].productList[k]) }}>
							<h1>计划表</h1>
							<p style={{ color: CalculatorStore.selectionSearchResult[i].productList[k].schedule == null ? 'red' : 'green' }}>{CalculatorStore.selectionSearchResult[i].productList[k].schedule == null ? '待生成' : '已生成'}</p>
						</div>
						<button onClick={() => { CalculatorStore.updateProductStatus(CalculatorStore.selectionSearchResult[i].productList[k].product_id) }}>更新状态</button>
					</li>
				);
			}
			view.push(
				<li className="order-list-item">
					<div className="order-information">
						<div>
							<h1>订单号</h1>
							<p>{CalculatorStore.selectionSearchResult[i].order_id}</p>
						</div>
						<div>
							<h1>创建时间</h1>
							<p>{creationTime}</p>
						</div>
						<div>
							<h1>取货方式</h1>
							<p>{collectOption}</p>
						</div>
						<div>
							<h1>取件人</h1>
							<p>{CalculatorStore.selectionSearchResult[i].recipient_name}@{CalculatorStore.selectionSearchResult[i].recipient_server}</p>
						</div>
						<div className="chevron">
							<span className="iconfont-chevron-down" />
						</div>
					</div>
					<button onClick={() => { CalculatorStore.updateOrderStatus(CalculatorStore.selectionSearchResult[i].order_id) }}>确认订单</button>
					<ul className="product-list">
						{productListView}
					</ul>
				</li>
			);
		}
		return view;
	}

	return (
		<div className="selection">
			<div className="topbar">
				<ul className="left-group">
					<li onClick={() => { CalculatorStore.updateDisplayComponent('Configuration') }}><span className="iconfont-chevron-left" />返回至配置板</li>
				</ul>
				<ul className="right-group"></ul>
			</div>
			<div className="content">
				{/* <div className="search">
                    <input type="text" />
                    <button>搜索</button>
                </div> */}
				<div className="result">
					<ul className="order-list">
						{generateResult()}
					</ul>
				</div>
			</div>
		</div>
	);
});