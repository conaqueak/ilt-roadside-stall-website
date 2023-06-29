import * as React from 'react';
import { observer } from 'mobx-react';
import { useNavigate, useParams } from 'react-router-dom';
import { CopyToClipboard } from 'react-copy-to-clipboard';

import config from '../../../config.json';
import CalculatorStore from '../../store/Calculator';
import QueryStore from '../../store/Query';

export default observer(function Product(props: any) {
	const { product } = useParams();
	const navigate = useNavigate();

	React.useEffect(() => {
		QueryStore.getProduct(String(product));
	}, []);

	function generateProductType() {
		if (QueryStore.productObject.type == 'leve') {
			return '理符任务独立包';
		} else if (QueryStore.productObject.type == 'job') {
			return '职业任务独立包';
		} else {
			return '理符/职业任务组合包';
		}
	}

	function generateJobName() {
		switch (QueryStore.productObject.job_id) {
			case 1: return '刻木匠';
			case 2: return '锻铁匠';
			case 3: return '铸甲匠';
			case 4: return '雕金匠';
			case 5: return '制革匠';
			case 6: return '裁衣匠';
			case 7: return '炼金术士';
			case 8: return '烹调师';
			default: return '未知';
		}
	}

	function generateAllowanceCost() {
		if (CalculatorStore.configurationMode != 'job') {
			return CalculatorStore.scheduleAllowanceCost;
		} else {
			return '不适用';
		}
	}

	function generateBeginner() {
		if (CalculatorStore.configurationMode != 'job') {
			return CalculatorStore.configurationBeginner ? '是' : '否';
		} else {
			return '不适用';
		}
	}

	function generateCityOnly() {
		if (CalculatorStore.configurationMode != 'job') {
			return CalculatorStore.configurationCityOnly ? '是' : '否';
		} else {
			return '不适用';
		}
	}

	function generateLevelCurrent() {
		if (CalculatorStore.configurationMode != 'job') {
			return CalculatorStore.scheduleLevelCurrent;
		} else {
			return '不适用';
		}
	}

	function generateLevelTarget() {
		if (CalculatorStore.configurationMode != 'job') {
			return CalculatorStore.scheduleLevelTarget;
		} else {
			return '不适用';
		}
	}

	function generateTotalExpReward() {
		if (CalculatorStore.configurationMode != 'job') {
			return CalculatorStore.scheduleTotalExpReward.toLocaleString();
		} else {
			return '不适用';
		}
	}

	function generateTotalExpOverflow() {
		if (CalculatorStore.configurationMode != 'job') {
			return CalculatorStore.scheduleTotalExpOverflow.toLocaleString();
		} else {
			return '不适用';
		}
	}

	function generateLogTypeProgress() {
		if (CalculatorStore.configurationMode != 'job') {
			if (CalculatorStore.configurationLogIgnore) {
				return (<div>已忽略</div>);
			} else {
				return `${CalculatorStore.scheduleLogTypeProgress} / 5`;
			}
		} else {
			return '不适用';
		}
	}

	function generateLogTimesProgress() {
		if (CalculatorStore.configurationMode != 'job') {
			if (CalculatorStore.configurationLogIgnore) {
				return (<div>已忽略</div>);
			} else {
				return `${CalculatorStore.scheduleLogTimesProgress} / 20`;
			}
		} else {
			return '不适用';
		}
	}

	function generateLogTypeNameCompletion() {
		if (CalculatorStore.configurationMode != 'job') {
			let view = [];
			if (CalculatorStore.configurationLogIgnore) {
				return (<div>已忽略</div>);
			} else {
				for (let i in CalculatorStore.scheduleLogTypeNameCompletion) {
					view.push(
						<div>✔ {CalculatorStore.scheduleLogTypeNameCompletion[i]}</div>
					)
				}
			}
			return view;
		} else {
			return (<div>不适用</div>);
		}
	}

	function generateTableData() {
		if (QueryStore.productObject == undefined) return;
		// 此处为了减轻运算负担，所以没有对任务列表进行深拷贝，以免数据出错，请不要对该列表内容进行任何修改
		const questList = QueryStore.productObject.schedule;
		let finalStructure = [];

		for (let i = 0; i < questList.length; i++) {
			let currentQuestStructure = [];

			if ('leve_id' in questList[i]) {
				currentQuestStructure.push(<td>{i + 1}</td>);
				currentQuestStructure.push(<td className="align-right">{questList[i].leve_level}级</td>);
				currentQuestStructure.push(
					<td className="align-left">
						<div className="title">
							<img src={`${config.IMAGE_URL_PREFIX}/071041_hr1.png`} />
							<CopyToClipboard text={questList[i].leve_title}>
								<div className="global-click-to-copy">
									{questList[i].leve_title}
								</div>
							</CopyToClipboard>
						</div>
					</td>
				);
				currentQuestStructure.push(
					<td className="align-left">
						<div className="item">
							<div>
								<img src={questList[i].leve_item_hq_icon_url} />
								<CopyToClipboard text={questList[i].leve_item_name}>
									<div className="global-click-to-copy">
										{questList[i].leve_item_name}
									</div>
								</CopyToClipboard>
								<div className="hq">
									{questList[i].itemQuality == 'hq' ? '\uE03C' : ''}
								</div>
							</div>
							<div className="amount align-left">
								×{questList[i].leve_item_amount * (1 + questList[i].repeatTimes)}
							</div>
						</div>
					</td>
				);
				currentQuestStructure.push(<td>{1 + questList[i].repeatTimes}</td>);
				currentQuestStructure.push(<td>{questList[i].totalAllowanceCost}</td>);
				currentQuestStructure.push(<td className="align-right">{`${questList[i].leve_issuer_name}`}</td>);
				currentQuestStructure.push(
					<td className="align-left">
						<div>
							<img src={questList[i].leve_issuer_zone_icon_url} />
							<CopyToClipboard text={`${questList[i].leve_issuer_place_name} (${questList[i].leve_issuer_x}, ${questList[i].leve_issuer_y})`}>
								<div className="global-click-to-copy">
									{`${questList[i].leve_issuer_place_name} (${questList[i].leve_issuer_x}, ${questList[i].leve_issuer_y})`}
								</div>
							</CopyToClipboard>
						</div>
					</td>
				);

				finalStructure.push(<tr>{currentQuestStructure}</tr>);
			} else {
				let itemTypeAmount = 0;
				for (let j = 1; j < 5; j++) {
					if (questList[i][`quest_item_id_${j}`] == 0) break;
					itemTypeAmount++;
				}
				let rowSpan = itemTypeAmount ? itemTypeAmount : 1;
				for (let j = 1; j < 5; j++) {
					if (questList[i][`quest_item_materia_id_${j}`] == 0) continue;
					rowSpan++;
				}

				currentQuestStructure.push(<td rowSpan={rowSpan}>{i + 1}</td>);
				currentQuestStructure.push(<td rowSpan={rowSpan} className="align-right">{questList[i].quest_level}级</td>);
				currentQuestStructure.push(
					<td rowSpan={rowSpan} className="align-left">
						<div className="title">
							<img src={`${config.IMAGE_URL_PREFIX}/071141_hr1.png`} />
							<CopyToClipboard text={questList[i].quest_title}>
								<div className="global-click-to-copy">
									{questList[i].quest_title}
								</div>
							</CopyToClipboard>
						</div>
					</td>
				);
				if (itemTypeAmount > 0) {
					currentQuestStructure.push(
						<td className="align-left">
							<div className="item">
								<div>
									<img src={questList[i].quest_item_hq_1 ? questList[i].quest_item_hq_icon_url_1 : questList[i].quest_item_nq_icon_url_1} />
									<CopyToClipboard text={questList[i].quest_item_name_1}>
										<div className="global-click-to-copy">
											{questList[i].quest_item_name_1}
										</div>
									</CopyToClipboard>
									<div className="hq">
										{questList[i].quest_item_hq_1 ? '\uE03C' : ''}
									</div>
								</div>
								<div className="amount align-left">
									×{questList[i].quest_item_amount_1}
								</div>
							</div>
						</td>
					);
				} else {
					currentQuestStructure.push(<td>-</td>);
				}
				currentQuestStructure.push(<td rowSpan={rowSpan}>-</td>);
				currentQuestStructure.push(<td rowSpan={rowSpan}>-</td>);
				currentQuestStructure.push(
					<td rowSpan={rowSpan} className="align-right">
						{`${questList[i].quest_issuer_name}`}
					</td>
				);
				currentQuestStructure.push(
					<td rowSpan={rowSpan} className="align-left">
						<div>
							<img src={questList[i].quest_issuer_zone_icon_url} />
							<CopyToClipboard text={`${questList[i].quest_issuer_place_name} (${questList[i].quest_issuer_x}, ${questList[i].quest_issuer_y})`}>
								<div className="global-click-to-copy">
									{`${questList[i].quest_issuer_place_name} (${questList[i].quest_issuer_x}, ${questList[i].quest_issuer_y})`}
								</div>
							</CopyToClipboard>
						</div>
					</td>
				);

				finalStructure.push(<tr>{currentQuestStructure}</tr>);

				if (questList[i].quest_item_materia_id_1 != 0) {
					if (questList[i].quest_item_materia_id_1 != 1) {
						finalStructure.push(
							<tr>
								<td className="align-left">
									<div className="item">
										<div className="materia">
											<img src={questList[i].quest_item_materia_icon_url_1} />
											<CopyToClipboard text={questList[i].quest_item_materia_name_1}>
												<div className="global-click-to-copy">
													{questList[i].quest_item_materia_name_1}
												</div>
											</CopyToClipboard>
										</div>
									</div>
								</td>
							</tr>
						);
					} else {
						finalStructure.push(
							<tr>
								<td className="align-left">
									<div className="item">
										<div className="materia">
											<img src={questList[i].quest_item_materia_icon_url_1} />
											{questList[i].quest_item_materia_name_1}
										</div>
									</div>
								</td>
							</tr>
						);
					}
				}
				for (let k = 0; k < itemTypeAmount - 1; k++) {
					finalStructure.push(
						<tr>
							<td className="align-left">
								<div className="item">
									<div>
										<img src={questList[i][`quest_item_hq_${k + 2}`] ? questList[i][`quest_item_hq_icon_url_${k + 2}`] : questList[i][`quest_item_nq_icon_url_${k + 2}`]} />
										<CopyToClipboard text={questList[i][`quest_item_name_${k + 2}`]}>
											<div className="global-click-to-copy">
												{questList[i][`quest_item_name_${k + 2}`]}
											</div>
										</CopyToClipboard>
										<div className="hq">
											{questList[i][`quest_item_hq_${k + 2}`] ? '\uE03C' : ''}
										</div>
									</div>
									<div className="amount align-left">
										×{questList[i][`quest_item_amount_${k + 2}`]}
									</div>
								</div>
							</td>
						</tr>
					);
					if (questList[i][`quest_item_materia_id_${k + 2}`] != 0) {
						if (questList[i][`quest_item_materia_id_${k + 2}`] != 1) {
							finalStructure.push(
								<tr>
									<td className="align-left">
										<div className="item">
											<div className="materia">
												<img src={questList[i][`quest_item_materia_icon_url_${k + 2}`]} />
												<CopyToClipboard text={questList[i][`quest_item_materia_name_${k + 2}`]}>
													<div className="global-click-to-copy">
														{questList[i][`quest_item_materia_name_${k + 2}`]}
													</div>
												</CopyToClipboard>
											</div>
										</div>
									</td>
								</tr>
							);
						} else {
							finalStructure.push(
								<tr>
									<td className="align-left">
										<div className="item">
											<div className="materia">
												<img src={questList[i][`quest_item_materia_icon_url_${k + 2}`]} />
												{questList[i][`quest_item_materia_name_${k + 2}`]}
											</div>
										</div>
									</td>
								</tr>
							);
						}
					}
				}
			}
		}

		return (
			<tbody>
				{finalStructure}
			</tbody>
		);
	}

	return (
		<div className="product">
			<div className="schedule">
				<div className="table">
					<table>
						<thead>
							<tr>
								<th>序号</th>
								<th>等级</th>
								<th>任务</th>
								<th>交纳物品</th>
								<th>次数</th>
								<th>限额</th>
								<th>接受角色</th>
								<th>接受地点</th>
							</tr>
						</thead>
						{generateTableData()}
					</table>
				</div>
			</div>
		</div>
	);
});