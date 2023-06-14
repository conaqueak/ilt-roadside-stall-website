import * as React from 'react';
import { observer } from 'mobx-react';
import { useNavigate } from 'react-router-dom';

import ProfileStore from '../../store/Profile';
import ShoppingBagStore from '../../store/ShoppingBag';

import deepCopy from '../../utils/deepCopy';

export default observer(function Bag(props: any) {
	const navigate = useNavigate();

	React.useEffect(() => {
		ShoppingBagStore.updateSelectAllButtonAvailable();
		ShoppingBagStore.updateRemoveSelectedButtonAvailable();
		ShoppingBagStore.updateRemoveAllButtonAvailable();
		ShoppingBagStore.updateSubmitButtonAvailable();
	});

	function productIdCheck(array: any, id: number) {
		let result = false;
		for (let i = 0; i < array.length; i++) {
			if (array[i].orderId == id) {
				result = true;
				break;
			}
		}
		return result;
	}

	function generateProductList(): any {
		const productList = deepCopy(ShoppingBagStore.productList);
		let view = [];
		for (let i = 0; i < productList.length; i++) {
			view.push(
				<div className={`product ${productIdCheck(ShoppingBagStore.productSelected, productList[i].orderId) ? 'selected' : ''}`} onClick={() => { ShoppingBagStore.updateProductSelected(productList[i]) }}>
					<div className="left">
						<img src={`https://oss.coinaqrs.com/ffxivasset/${194230 + productList[i].jobId - 1}_hr1.png`} />
						<div>
							<h1>{productList[i].productName}</h1>
							<h2>{productList[i].productDescription}</h2>
						</div>
					</div>
					<div className="right">
						<h1>{Number(productList[i].price).toLocaleString()}&nbsp;&nbsp;GILS</h1>
						<img src="https://oss.coinaqrs.com/ffxivasset/065002_hr1.png" />
					</div>
				</div>
			);
		}
		return view;
	}

	function goCheckout() {
		ProfileStore.updateLatestProfile();
		navigate('/shopping-bag/checkout');
	}

	return (
		<div className="bag">
			<div className="container">
				<div className="top-group">
					<div className="left">
						<button className={`select-all ${ShoppingBagStore.selectAllButtonAvailable ? 'available' : 'not-available'}`} onClick={() => { ShoppingBagStore.productList.length == ShoppingBagStore.productSelected.length ? ShoppingBagStore.deselectAllProduct() : ShoppingBagStore.selectAllProduct() }}>{ShoppingBagStore.selectAllButtonText}</button>
						<button className={ShoppingBagStore.removeSelectedButtonAvailable ? 'available' : 'not-available'} onClick={() => { ShoppingBagStore.removeSelectedProduct() }}>移除选中商品</button>
						<button className={ShoppingBagStore.removeAllButtonAvailable ? 'available' : 'not-available'} onClick={() => { ShoppingBagStore.removeAllProduct() }}>清空购物袋</button>
					</div>
					<div className="right">
						<div>
							<h1>{ShoppingBagStore.productPriceSelected.toLocaleString()}&nbsp;&nbsp;GILS</h1>
							<h2>已选价格合计</h2>
						</div>
						<img src="https://oss.coinaqrs.com/ffxivasset/065002_hr1.png" />
						<button className={ShoppingBagStore.submitButtonAvailable ? 'available' : 'not-available'} onClick={() => { ShoppingBagStore.submitButtonAvailable ? goCheckout() : () => { return false; } }}>结算</button>
					</div>
				</div>
				<div className="line"></div>
				<div className="list">
					{generateProductList()}
				</div>
			</div>
		</div>
	);
});