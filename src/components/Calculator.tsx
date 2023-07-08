import * as React from 'react';
import { observer } from 'mobx-react';

import config from '../../config.json';

import CalculatorStore from '../store/Calculator';
import Configuration from './Calculator/Configuration';
import Schedule from './Calculator/Schedule';
import Selection from './Calculator/Selection';

export default observer(function Calculator(props: any) {
	React.useEffect(() => {
		document.title = `能工巧匠理符/职业任务计算器${config.PAGE_TITLE_SUFFIX}`;
	}, []);

	function generateBody() {
		if (CalculatorStore.displayComponent == 'Configuration') {
			return <Configuration />;
		} else if (CalculatorStore.displayComponent == 'Schedule') {
			return <Schedule />;
		} else if (CalculatorStore.displayComponent == 'Selection') {
			return <Selection />;
		}
	}

	return (
		<div id="component-calculator">
			<div className="header">
				<div className="container">
					<h1>能工巧匠理符/职业任务计算器</h1>
				</div>
			</div>
			<div className="body">
				<div className="container">
					{generateBody()}
				</div>
			</div>
		</div>
	);
});