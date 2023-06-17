import * as React from 'react';
import { observer } from 'mobx-react';
import { useNavigate } from 'react-router-dom';

import deepCopy from '../../utils/deepCopy';
import generateCaptchaCode from '../../utils/captchaCode';

import ProfileStore from '../../store/Profile';
import ShoppingBagStore from '../../store/ShoppingBag';

interface DropdownRefs {
	[key: string]: React.RefObject<HTMLDivElement>;
}

export default observer(function Checkout(props: any) {
	const [firstRender, setFirstRender] = React.useState(true);
	const navigate = useNavigate();

	const dropdownRefs: DropdownRefs = {
		recipientServerDropdown: React.useRef<HTMLDivElement>(null),
		deliveryServerDropdown: React.useRef<HTMLDivElement>(null),
		deliveryAddressDropdown: React.useRef<HTMLDivElement>(null)
	};

	function recipientServerDropdownClickOutside(event: MouseEvent) {
		if (dropdownRefs.recipientServerDropdown.current && !dropdownRefs.recipientServerDropdown.current.contains(event.target as Node) && ShoppingBagStore.recipientServerDropdownOpen) {
			ShoppingBagStore.updateRecipientServerDropdownOpen(false);
		}
	}

	function deliveryServerDropdownClickOutside(event: MouseEvent) {
		if (dropdownRefs.deliveryServerDropdown.current && !dropdownRefs.deliveryServerDropdown.current.contains(event.target as Node) && ShoppingBagStore.deliveryServerDropdownOpen) {
			ShoppingBagStore.updateDeliverServerDropdownOpen(false);
		}
	}

	function deliveryAddressDropdownClickOutside(event: MouseEvent) {
		if (dropdownRefs.deliveryAddressDropdown.current && !dropdownRefs.deliveryAddressDropdown.current.contains(event.target as Node) && ShoppingBagStore.deliveryAddressDropdownOpen) {
			ShoppingBagStore.updateDeliverAddressDropdownOpen(false);
		}
	}

	React.useEffect(() => {
		setFirstRender(false);

		ProfileStore.requestProfileInformation();
		ShoppingBagStore.updateCheckoutCaptchaCode(generateCaptchaCode('checkout-captcha-image'));
		ShoppingBagStore.resetPointsConsume();

		document.addEventListener("mousedown", recipientServerDropdownClickOutside);
		document.addEventListener("mousedown", deliveryServerDropdownClickOutside);
		document.addEventListener("mousedown", deliveryAddressDropdownClickOutside);

		return () => {
			document.removeEventListener("mousedown", recipientServerDropdownClickOutside);
			document.removeEventListener("mousedown", deliveryServerDropdownClickOutside);
			document.removeEventListener("mousedown", deliveryAddressDropdownClickOutside);
		};
	}, []);

	React.useEffect(() => {
		if (!firstRender) {
			ProfileStore.requestProfileInformation();
			ShoppingBagStore.updateCheckoutCaptchaCode(generateCaptchaCode('checkout-captcha-image'));
			ShoppingBagStore.resetPointsConsume();
			navigate(ShoppingBagStore.url);
			window.scroll(0, 0);
		}
	}, [ShoppingBagStore.navigateTrigger]);

	function generateProductList(): any {
		const productList = deepCopy(ShoppingBagStore.productSelected);
		let view = [];
		for (let i = 0; i < productList.length; i++) {
			view.push(
				<div className="product">
					<img src={`https://oss.coinaqrs.com/ffxivasset/${194230 + productList[i].jobId - 1}_hr1.png`} />
					<div className="name">
						<h1>{productList[i].productName}</h1>
						<h2>{productList[i].productDescription}</h2>
					</div>
					<div className="price">
						<h1>{Number(productList[i].price).toLocaleString()}&nbsp;&nbsp;GILS</h1>
						<img src="https://oss.coinaqrs.com/ffxivasset/065002_hr1.png" />
					</div>
				</div>
			);
		}
		return view;
	}

	function generateRecipientServerList(): any {
		const serverList = deepCopy(ShoppingBagStore.serverList);
		let view = [];
		for (let i = 0; i < serverList.length; i++) {
			view.push(
				<li onClick={() => { ShoppingBagStore.updateRecipientServer(serverList[i]); ShoppingBagStore.updateRecipientServerDropdownOpen(false); }}>
					{serverList[i]}
				</li>
			);
		}
		return view;
	}

	function generateDeliverServerList(): any {
		const serverList = deepCopy(ShoppingBagStore.serverList);
		let view = [];
		for (let i = 0; i < serverList.length; i++) {
			view.push(
				<li onClick={() => { ShoppingBagStore.updateDeliverServer(serverList[i]); ShoppingBagStore.updateDeliverServerDropdownOpen(false); }}>
					{serverList[i]}
				</li>
			);
		}
		return view;
	}

	function generateAddressList(): any {
		const cityList = deepCopy(ShoppingBagStore.cityList);
		const landmarkList = deepCopy(ShoppingBagStore.landmarkList);
		let view = [];
		for (let i = 0; i < cityList.length; i++) {
			for (let j = 0; j < landmarkList.length; j++) {
				view.push(
					<li onClick={() => { ShoppingBagStore.updateDeliverAddress(`${cityList[i]}：${landmarkList[j]}`); ShoppingBagStore.updateDeliverAddressDropdownOpen(false); }}>
						{`${cityList[i]}：${landmarkList[j]}`}
					</li>
				);
			}
		}
		return view;
	}

	function deliveryServerChunk(): any {
		if (ShoppingBagStore.collectOptions == 'Pickup') {
			return (
				<>
					<h1>取件服务器</h1>
					<div className="pickup-content">柔风海湾</div>
				</>
			);
		} else {
			return (
				<>
					<h1>收件服务器</h1>
					<div className={`global-dropdown-selection ${ShoppingBagStore.deliveryServerDropdownOpen ? 'open' : ''}`} ref={dropdownRefs.deliveryServerDropdown}>
						<div className={`selected ${ShoppingBagStore.deliveryServerDropdownOpen ? 'open' : ''}`} onClick={() => { ShoppingBagStore.updateDeliverServerDropdownOpen() }}>
							<h1>{ShoppingBagStore.deliveryServer == '' ? '选择收件服务器' : ShoppingBagStore.deliveryServer}</h1>
							<span className={`iconfont-chevron-down ${ShoppingBagStore.deliveryServerDropdownOpen ? 'open' : ''}`} />
						</div>
						<ul className={ShoppingBagStore.deliveryServerDropdownOpen ? 'open' : ''}>
							{generateDeliverServerList()}
						</ul>
					</div>
				</>
			);
		}
	}

	function deliveryAddressChunk(): any {
		if (ShoppingBagStore.collectOptions == 'Pickup') {
			return (
				<>
					<h1>取件地址</h1>
					<div className="pickup-content">格里达尼亚：旅行莫古力</div>
				</>
			);
		} else {
			return (
				<>
					<h1>收件地址</h1>
					<div className={`global-dropdown-selection ${ShoppingBagStore.deliveryAddressDropdownOpen ? 'open' : ''}`} ref={dropdownRefs.deliveryAddressDropdown}>
						<div className={`selected ${ShoppingBagStore.deliveryAddressDropdownOpen ? 'open' : ''}`} onClick={() => { ShoppingBagStore.updateDeliverAddressDropdownOpen() }}>
							<h1>{ShoppingBagStore.deliveryAddress == '' ? '选择收件地址' : ShoppingBagStore.deliveryAddress}</h1>
							<span className={`iconfont-chevron-down ${ShoppingBagStore.deliveryAddressDropdownOpen ? 'open' : ''}`} />
						</div>
						<ul className={ShoppingBagStore.deliveryAddressDropdownOpen ? 'open' : ''}>
							{generateAddressList()}
						</ul>
					</div>
				</>
			);
		}
	}

	return (
		<div className="checkout">
			<div className="container">
				<div className="detail">
					<h1>订单明细</h1>
					<div className="line" />
					<div className="product-list">
						{generateProductList()}
					</div>
					<div className="line" />
					<div className="total-price">
						<img src="https://oss.coinaqrs.com/ffxivasset/065002_hr1.png" />
						<div>
							<h1>GILS&nbsp;&nbsp;{(ShoppingBagStore.productPriceSelected - ShoppingBagStore.pointsConsume).toLocaleString()}</h1>
							<h2>订单总价</h2>
						</div>
					</div>
				</div>
				<div className="line" />
				<div className="information">
					<div className="collect-options">
						<div className={ShoppingBagStore.collectOptions == 'Delivery' ? 'selected' : ''} onClick={() => { ShoppingBagStore.updateCollectOptions('Delivery') }}><span className="iconfont-airplane" />送货上门</div>
						<div className={ShoppingBagStore.collectOptions == 'Pickup' ? 'selected' : ''} onClick={() => { ShoppingBagStore.updateCollectOptions('Pickup') }}><span className="iconfont-bag-heart" />门店自提</div>
					</div>
					<div className="recipient-chunk">
						<h1>收件人</h1>
						<div>
							<input className="name-input" type="text" spellCheck={false} value={ShoppingBagStore.recipientName} onChange={event => { ShoppingBagStore.bindRecipientName(event) }} onBlur={() => { ShoppingBagStore.checkRecipientName() }} />
							<p>@</p>
							<div className={`global-dropdown-selection recipient-server-selection ${ShoppingBagStore.recipientServerDropdownOpen ? 'open' : ''}`} ref={dropdownRefs.recipientServerDropdown}>
								<div className={`selected ${ShoppingBagStore.recipientServerDropdownOpen ? 'open' : ''}`} onClick={() => { ShoppingBagStore.updateRecipientServerDropdownOpen() }}>
									<h1>{ShoppingBagStore.recipientServer == '' ? '选择归属服务器' : ShoppingBagStore.recipientServer}</h1>
									<span className={`iconfont-chevron-down ${ShoppingBagStore.recipientServerDropdownOpen ? 'open' : ''}`} />
								</div>
								<ul className={ShoppingBagStore.recipientServerDropdownOpen ? 'open' : ''}>
									{generateRecipientServerList()}
								</ul>
							</div>
						</div>
					</div>
					<div className="server-chunk">
						{deliveryServerChunk()}
					</div>
					<div className="address-chunk">
						{deliveryAddressChunk()}
					</div>
					<div className="comment-chunk">
						<h1>订单留言</h1>
						<textarea spellCheck={false} value={ShoppingBagStore.orderComment} onChange={event => { ShoppingBagStore.bindOrderComment(event) }} />
					</div>
					<div className="point-chunk">
						<h1>使用积分</h1>
						<div>
							<p>{ProfileStore.latestProfile == null ? '该功能仅对注册会员开放' : `您目前持有 ${ProfileStore.latestProfile.points.toLocaleString()} 积分`}</p>
							<input type="text" spellCheck={false} value={ShoppingBagStore.pointsConsume} onChange={event => { ShoppingBagStore.bindPointsConsume(event) }} disabled={ProfileStore.latestProfile == null ? true : false} />
							<p>{ProfileStore.latestProfile == null ? '立即加入成为会员享受积分抵扣优惠' : `使用后将剩余 ${(ProfileStore.latestProfile.points - ShoppingBagStore.pointsConsume).toLocaleString()} 积分`}</p>
						</div>
					</div>
					<div className="captcha-chunk">
						<h1>验证码</h1>
						<div>
							<input type="text" spellCheck={false} value={ShoppingBagStore.checkoutCaptchaField} onChange={event => { ShoppingBagStore.bindCheckoutCaptchaField(event) }} />
							<canvas id="checkout-captcha-image" className="captcha-code"></canvas>
							<button className="refresh-captcha-button" onClick={() => { ShoppingBagStore.updateCheckoutCaptchaCode(generateCaptchaCode('checkout-captcha-image')); ShoppingBagStore.clearCheckoutCaptchaField() }}><span className="iconfont-arrow-clockwise" /></button>
						</div>
					</div>
					<p>{ShoppingBagStore.checkoutResponseMessage}</p>
					<button onClick={() => { ShoppingBagStore.checkoutFinalCheck() }}><span className="iconfont-box-seam" />提交订单</button>
				</div>
			</div>
		</div>
	);
});