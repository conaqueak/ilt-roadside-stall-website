import * as React from 'react';
import { observer } from 'mobx-react';
import { useNavigate, useParams } from 'react-router-dom';

import config from '../../../config.json';
import * as dateFormat from '../../utils/dateFormat';

import QueryStore from '../../store/Query';

export default observer(function Order(props: any) {
	const { order } = useParams();
	const navigate = useNavigate();

	React.useEffect(() => {
		QueryStore.getOrder(String(order));
	}, []);

	function getOrderPrice() {
		let price = 0;
		for (let i in QueryStore.orderObject.productList) {
			price += QueryStore.orderObject.productList[i].price;
		}
		return price;
	}

	function generateProductList() {
		let view: any = [];
		for (let i in QueryStore.orderObject.productList) {
			view.push(
				<li onClick={() => { QueryStore.orderObject.productList[i].product_status == 6 ? navigate(`/query/${QueryStore.orderObject.productList[i].order_id}/${QueryStore.orderObject.productList[i].product_id}`) : () => { return false } }}>
					<div className="product-information">
						<div>
							<h1>产品号</h1>
							<p>{QueryStore.orderObject.productList[i].product_id}</p>
						</div>
						<div>
							<h1>价格</h1>
							<p>{Number(QueryStore.orderObject.productList[i].price).toLocaleString()}</p>
						</div>
						<div>
							<h1>名称</h1>
							<p>{QueryStore.orderObject.productList[i].name}</p>
						</div>
						<div>
							<h1>描述</h1>
							<p>{QueryStore.orderObject.productList[i].description}</p>
						</div>
						<div className="schedule-tip">{QueryStore.orderObject.productList[i].product_status == 6 ? '点击查看计划表' : '签收后可查看计划表'}</div>
					</div>
					<div className="product-status">
						<div className={`status-group ${QueryStore.orderObject.productList[i].product_status >= 1 ? 'active' : ''}`}>
							<img src={`${config.IMAGE_URL_PREFIX}/060997_hr1.png`} />
							<h1>正在制定计划</h1>
							<p>{QueryStore.orderObject.productList[i].product_status >= 1 ? dateFormat.format2(new Date(QueryStore.orderObject.productList[i].product_status_1_timestamp)) : '-'}</p>
						</div>
						<div className={`line ${QueryStore.orderObject.productList[i].product_status >= 2 ? 'active' : ''}`} />
						<div className={`status-group ${QueryStore.orderObject.productList[i].product_status >= 2 ? 'active' : ''}`}>
							<img src={`${config.IMAGE_URL_PREFIX}/063902_hr1.png`} />
							<h1>等待计划执行</h1>
							<p>{QueryStore.orderObject.productList[i].product_status >= 2 ? dateFormat.format2(new Date(QueryStore.orderObject.productList[i].product_status_2_timestamp)) : '-'}</p>
						</div>
						<div className={`line ${QueryStore.orderObject.productList[i].product_status >= 3 ? 'active' : ''}`} />
						<div className={`status-group ${QueryStore.orderObject.productList[i].product_status >= 3 ? 'active' : ''}`}>
							<img src={`${config.IMAGE_URL_PREFIX}/060996_hr1.png`} />
							<h1>正在制作成品</h1>
							<p>{QueryStore.orderObject.productList[i].product_status >= 3 ? dateFormat.format2(new Date(QueryStore.orderObject.productList[i].product_status_3_timestamp)) : '-'}</p>
						</div>
						<div className={`line ${QueryStore.orderObject.productList[i].product_status >= 4 ? 'active' : ''}`} />
						<div className={`status-group ${QueryStore.orderObject.productList[i].product_status >= 4 ? 'active' : ''}`}>
							<img src={`${config.IMAGE_URL_PREFIX}/060995_hr1.png`} />
							<h1>仓库正在打包</h1>
							<p>{QueryStore.orderObject.productList[i].product_status >= 4 ? dateFormat.format2(new Date(QueryStore.orderObject.productList[i].product_status_4_timestamp)) : '-'}</p>
						</div>
						<div className={`line ${QueryStore.orderObject.productList[i].product_status >= 5 ? 'active' : ''}`} />
						<div className={`status-group ${QueryStore.orderObject.productList[i].product_status >= 5 ? 'active' : ''}`}>
							<img src={`${config.IMAGE_URL_PREFIX}/063931_hr1.png`} />
							<h1>待取件/送货中</h1>
							<p>{QueryStore.orderObject.productList[i].product_status >= 5 ? dateFormat.format2(new Date(QueryStore.orderObject.productList[i].product_status_5_timestamp)) : '-'}</p>
						</div>
						<div className={`line ${QueryStore.orderObject.productList[i].product_status >= 6 ? 'active' : ''}`} />
						<div className={`status-group ${QueryStore.orderObject.productList[i].product_status >= 6 ? 'active' : ''}`}>
							<img src={`${config.IMAGE_URL_PREFIX}/063927_hr1.png`} />
							<h1>已签收</h1>
							<p>{QueryStore.orderObject.productList[i].product_status >= 6 ? dateFormat.format2(new Date(QueryStore.orderObject.productList[i].product_status_6_timestamp)) : '-'}</p>
						</div>
					</div>
				</li>
			);
		}
		return view;
	}

	return (
		<div className="order">
			<div className="order-id">
				<h1>订单号</h1>
				<p>{order}</p>
			</div>
			<div className="order-status">
				<div className={`status-group ${QueryStore.orderObject.order_status >= 1 ? 'active' : ''}`}>
					<img src={`${config.IMAGE_URL_PREFIX}/060969_hr1.png`} />
					<h1>已下单</h1>
					<p>{QueryStore.orderObject.order_status >= 1 ? dateFormat.format2(new Date(QueryStore.orderObject.order_status_1_timestamp)) : '-'}</p>
				</div>
				<div className={`line ${QueryStore.orderObject.order_status >= 2 ? 'active' : ''}`} />
				<div className={`status-group ${QueryStore.orderObject.order_status >= 2 ? 'active' : ''}`}>
					<img src={`${config.IMAGE_URL_PREFIX}/060935_hr1.png`} />
					<h1>已接单</h1>
					<p>{QueryStore.orderObject.order_status >= 2 ? dateFormat.format2(new Date(QueryStore.orderObject.order_status_2_timestamp)) : '-'}</p>
				</div>
				<div className={`line ${QueryStore.orderObject.order_status >= 3 ? 'active' : ''}`} />
				<div className={`status-group ${QueryStore.orderObject.order_status >= 3 ? 'active' : ''}`}>
					<img src={`${config.IMAGE_URL_PREFIX}/060960_hr1.png`} />
					<h1>已结单</h1>
					<p>{QueryStore.orderObject.order_status >= 3 ? dateFormat.format2(new Date(QueryStore.orderObject.order_status_3_timestamp)) : '-'}</p>
				</div>
			</div>
			<div className="order-information">
				<div>
					<h1>取货方式</h1>
					<p>{QueryStore.orderObject.collect_options == 'Pickup' ? '门店自提' : '送货上门'}</p>
				</div>
				<div>
					<h1>取件人</h1>
					<p>{QueryStore.orderObject.recipient_name}@{QueryStore.orderObject.recipient_server}</p>
				</div>
				<div>
					<h1>送货服务器</h1>
					<p>{QueryStore.orderObject.collect_options == 'Delivery' ? QueryStore.orderObject.delivery_server : '不适用'}</p>
				</div>
				<div>
					<h1>送货地址</h1>
					<p>{QueryStore.orderObject.collect_options == 'Delivery' ? QueryStore.orderObject.delivery_address : '不适用'}</p>
				</div>
				<div>
					<h1>积分使用</h1>
					<p>{Number(QueryStore.orderObject.points_consume).toLocaleString()}</p>
				</div>
				<div>
					<h1>订单抵扣后总价</h1>
					<p>{(getOrderPrice() - QueryStore.orderObject.points_consume).toLocaleString()}</p>
				</div>
				<div className="order-comment">
					<h1>订单留言</h1>
					<p>{QueryStore.orderObject.comment == null ? '(无留言)' : QueryStore.orderObject.comment}</p>
				</div>
			</div>
			<div className="order-product-list">
				<ul>
					{generateProductList()}
				</ul>
			</div>
		</div>
	);
});