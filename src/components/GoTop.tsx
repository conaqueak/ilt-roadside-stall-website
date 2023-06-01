import * as React from 'react';
import { observer } from 'mobx-react';

export default observer(function GoTop(props: any) {
	function goTop() {
		window.scroll(0, 0);
	}

	return (
		<div id="component-go-top" onClick={goTop}>
			<span className="iconfont-chevron-bar-up" />
		</div>
	);
});