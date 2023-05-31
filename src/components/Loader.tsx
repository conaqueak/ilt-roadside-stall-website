import * as React from 'react';
import { observer } from 'mobx-react';

import MainStore from '../store/Main';

export default observer(function Loader(props: any) {

	// 圆圈加载
	const Circle = () => {
		return (
			<div className="animation circle">
				<svg viewBox="0 0 80 80">
					<circle cx="40" cy="40" r="32"></circle>
				</svg>
			</div>
		);
	}

	// 正方加载
	const Square = () => {
		return (
			<div className="animation square">
				<svg viewBox="0 0 80 80">
					<rect x="8" y="8" width="64" height="64"></rect>
				</svg>
			</div>
		);
	}

	// 三角加载
	const Triangle = () => {
		return (
			<div className="animation triangle">
				<svg viewBox="0 0 86 80">
					<polygon points="43 8 79 72 7 72"></polygon>
				</svg>
			</div>
		);
	}

	// 加载完成
	const Complete = () => {
		return (
			<div className="animation tick">
				<svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
				</svg>
			</div>
		);
	}

	return (
		<>
			{MainStore.loaderLoading ? <Triangle /> : <Complete />}
			<div className="text">
				<h1>{MainStore.loaderTitle}</h1>
				<p>{MainStore.loaderDescription}</p>
			</div>
		</>
	);
});