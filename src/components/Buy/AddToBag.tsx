import * as React from 'react';
import { observer } from 'mobx-react';
import { useNavigate, useParams } from 'react-router-dom';

import MainStore from '../../store/Main';
import AddToBagStore from '../../store/AddToBag';

import { arrayValueCheck } from '../../utils/equalCheck';

export default observer(function AddToBag(props: any) {
	const { level } = useParams();
	const navigate = useNavigate();

	React.useEffect(() => {
		// 进入页面时确保所有内容是默认状态
		AddToBagStore.resetAll();

		AddToBagStore.updateOrderType(window.location.href.split('/')[4]);
		AddToBagStore.updateOrderMode(window.location.href.split('/')[5]);
		if (AddToBagStore.orderMode == 'preset') {
			if (AddToBagStore.orderType == 'leve') {
				AddToBagStore.updateLevelCurrent(Number(level?.split('-')[0]));
				AddToBagStore.updateLevelTarget(Number(level?.split('-')[1]));
				AddToBagStore.updateLogIgnore(true);
				if (AddToBagStore.levelCurrent < 50) {
					AddToBagStore.updateCityonly(1);
				}
			} else if (AddToBagStore.orderType == 'job') {
				AddToBagStore.updateJobIdAndNameSelected(1);
				AddToBagStore.updateJobQuestRequirementByRange(Number(level?.split('-')[0]), Number(level?.split('-')[1]));
				AddToBagStore.updateJobQuestAllRequired(false);
			} else {
				AddToBagStore.updateJobIdAndNameSelected(1);
				AddToBagStore.updateLevelCurrent(Number(level?.split('-')[0]));
				AddToBagStore.updateLevelTarget(Number(level?.split('-')[1]));
				AddToBagStore.updateJobQuestRequirementByRange(1, Number(level?.split('-')[1]));
				AddToBagStore.updateJobQuestAllRequired(true);
				AddToBagStore.updateLogIgnore(true);
				if (AddToBagStore.levelCurrent < 50) {
					AddToBagStore.updateCityonly(1);
				}
			}
		} else {
			if (AddToBagStore.orderType == 'leve') {
				// EMPTY.
			} else if (AddToBagStore.orderType == 'job') {
				// EMPTY.
			} else {
				AddToBagStore.updateJobIdAndNameSelected(1);
				AddToBagStore.updateJobQuestRequirementByRange(Number(level?.split('-')[0]), Number(level?.split('-')[1]));
			}
		}

		if (AddToBagStore.orderType == 'leve') {
			AddToBagStore.updateProductName('理符任务独立包');
		} else if (AddToBagStore.orderType == 'job') {
			AddToBagStore.updateProductName('职业任务独立包');
		} else {
			AddToBagStore.updateProductName('理符/职业任务组合包');
		}

		AddToBagStore.updateStepNumber();
	}, []);

	function addToBag() {
		if (AddToBagStore.confirmAvailable) {
			AddToBagStore.updateConfirming(true);
			AddToBagStore.updateConfirmAvailable(false);
			MainStore.updateLoaderLoading(true, '处理中', '正在为您的商品打包');
			AddToBagStore.addOrderIntoShoppingBag();
			setTimeout(() => {
				MainStore.updateLoaderLoading(false, '完成', '已为您将商品添加至购物袋中');
				navigate('/shopping-bag');
				window.scroll(0, 0);
			}, 1000);
		} else {
			return false;
		}
	}

	function generateHeaderTitle() {
		if (AddToBagStore.orderMode == 'preset') {
			return (
				<>
					<h1>一切即将准备就绪</h1>
					<h2>最后一步，完善以下设定</h2>
				</>
			);
		} else {
			return (
				<>
					<h1>开始定制专属于您的解决方案</h1>
					<h2>接下来，请您按照提示内容进行设定</h2>
				</>
			);
		}
	}

	function loopCreateJobQuestRequirementList() {
		let element = [];
		for (let i in AddToBagStore.jobQuestList) {
			element.push(
				<li className={`${arrayValueCheck(AddToBagStore.jobQuestRequirementOrder, i) ? 'global-effect-selected' : ''}`} onClick={() => { AddToBagStore.updateJobQuestRequirement(AddToBagStore.jobQuestList[i]); }}>
					<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
					<div>
						<h1>{AddToBagStore.jobQuestList[i].title}</h1>
						<h2>{AddToBagStore.jobNameSelected} {AddToBagStore.jobQuestList[i].level}级</h2>
					</div>
					<img src={AddToBagStore.jobQuestList[i].icon} />
				</li>
			);
		}
		return element;
	}

	function loopCreateJobQuestCompletionList() {
		let element = [];
		for (let i in AddToBagStore.jobQuestList) {
			if (AddToBagStore.jobQuestList[i].level < AddToBagStore.levelTarget) {
				element.push(
					<li className={`${!arrayValueCheck(AddToBagStore.jobQuestRequirementOrder, i) ? 'global-effect-selected' : ''}`} onClick={() => { AddToBagStore.updateJobQuestRequirementContinuousReverse(AddToBagStore.jobQuestList[i], AddToBagStore.orderMode == 'preset' ? Number(level?.split('-')[1]) - 1 : AddToBagStore.levelTarget - 1) }}>
						<img src="https://oss.coinaqrs.com/ffxivasset/071341_hr1.png" />
						<div>
							<h1>{AddToBagStore.jobQuestList[i].title}</h1>
							<h2>{AddToBagStore.jobNameSelected} {AddToBagStore.jobQuestList[i].level}级</h2>
						</div>
						<img src={AddToBagStore.jobQuestList[i].icon} />
					</li>
				);
			}
		}
		return element;
	}

	return (
		<div className="leve_customization">
			<div className="header">
				<div className="container">
					{generateHeaderTitle()}
				</div>
			</div>
			<div className="body">
				<div className="container">
					<div className="option job">
						<div className="step">{AddToBagStore.jobStepNumber}</div>
						<div className="content">
							<div className="description">
								<h1>职业</h1>
								<p>*您准备为哪个能工巧匠职业执行计划？</p>
							</div>
							<div className="selection">
								<ul>
									<li className={`${AddToBagStore.jobIdSelected == 1 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062502_hr1.png" />
										<p>刻木匠</p>
									</li>
									<li className={`${AddToBagStore.jobIdSelected == 2 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062503_hr1.png" />
										<p>锻铁匠</p>
									</li>
									<li className={`${AddToBagStore.jobIdSelected == 3 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062504_hr1.png" />
										<p>铸甲匠</p>
									</li>
									<li className={`${AddToBagStore.jobIdSelected == 4 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062505_hr1.png" />
										<p>雕金匠</p>
									</li>
									<li className={`${AddToBagStore.jobIdSelected == 5 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062506_hr1.png" />
										<p>制革匠</p>
									</li>
									<li className={`${AddToBagStore.jobIdSelected == 6 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062507_hr1.png" />
										<p>裁衣匠</p>
									</li>
									<li className={`${AddToBagStore.jobIdSelected == 7 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062508_hr1.png" />
										<p>炼金术士</p>
									</li>
									<li className={`${AddToBagStore.jobIdSelected == 8 ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updateJobIdAndNameSelected(event); }}>
										<img src="https://oss.coinaqrs.com/ffxivasset/062509_hr1.png" />
										<p>烹调师</p>
									</li>
								</ul>
							</div>
						</div>
					</div>
					<div className={`option level ${AddToBagStore.levelStepNumber == 0 ? 'hide' : 'show'}`}>
						<div className="step">{AddToBagStore.levelStepNumber}</div>
						<div className="content">
							<div className="description">
								<h1>等级</h1>
								<p>*填写所选职业当前的等级以及计划的目标等级。</p>
							</div>
							<div className="selection">
								<div className="box">
									<h1>当前等级</h1>
									<div>
										<input type="text" value={AddToBagStore.levelCurrent} onChange={(event) => { AddToBagStore.levelCurrentLimiter(event) }} onBlur={(event) => { AddToBagStore.updateLevelCurrent(event) }} className="level" />&nbsp;级（&nbsp;<input type="text" value={AddToBagStore.expCurrent} onChange={(event) => { AddToBagStore.updateExpCurrent(event) }} className="experience" />&nbsp;/<span>{AddToBagStore.expCurrentToNext.toLocaleString()}</span>）
									</div>
								</div>
								<div className="arrow">→</div>
								<div className="box">
									<h1>目标等级</h1>
									<div>
										<input type="text" value={AddToBagStore.levelTarget} onChange={(event) => { AddToBagStore.levelTargetLimiter(event) }} onBlur={(event) => { AddToBagStore.updateLevelTarget(event) }} className="level" />&nbsp;级（&nbsp;<input type="text" value={AddToBagStore.expTarget} onChange={(event) => { AddToBagStore.updateExpTarget(event) }} className="experience" />&nbsp;/<span>{AddToBagStore.expTargetToNext.toLocaleString()}</span>）
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className={`option job-quest-requirement ${AddToBagStore.jobQuestRequirementStepNumber == 0 ? 'hide' : 'show'}`}>
						<div className="step">{AddToBagStore.jobQuestRequirementStepNumber}</div>
						<div className="content">
							<div className="description">
								<h1>任务<div className={AddToBagStore.jobQuestAllRequired ? 'red' : 'grey'} onClick={() => { AddToBagStore.updateJobQuestAllRequired(); }}>{AddToBagStore.jobQuestAllRequired ? '已全选' : '非全选'}</div></h1>
								<p>*您需要哪个/些职业任务所需的物品？</p>
								<p style={{ color: 'red' }}>*默认情况下，为您选择全部的任务物品。</p>
								<p style={{ color: 'red' }}>*如果您只需要部分物品，可以点击上方“已全选”进行切换。</p>
							</div>
							<div className={`selection ${AddToBagStore.jobQuestAllRequired ? 'hide' : 'show'}`}>
								<ul>
									{loopCreateJobQuestRequirementList()}
								</ul>
							</div>
						</div>
					</div>
					<div className={`option job-quest-completion ${AddToBagStore.jobQuestCompletionStepNumber == 0 ? 'hide' : 'show'}`}>
						<div className="step">{AddToBagStore.jobQuestCompletionStepNumber}</div>
						<div className="content">
							<div className="description">
								<h1>职业任务<div className={AddToBagStore.jobQuestAllRequired ? 'red' : 'grey'} onClick={() => { AddToBagStore.updateJobQuestAllRequired(); }}>{AddToBagStore.jobQuestAllRequired ? '未完成过任何职业任务' : '曾完成过部分职业任务'}</div></h1>
								<p>*您已经完成了哪个/些职业任务？</p>
								<p style={{ color: 'red' }}>*默认情况下，视您没有完成过任何职业任务。</p>
								<p style={{ color: 'red' }}>*如果您已完成过除职业开放任务以外的职业任务，可以点击上方“未完成过任何职业任务”进行切换。</p>
							</div>
							<div className={`selection ${AddToBagStore.jobQuestAllRequired ? 'hide' : 'show'}`}>
								<ul>
									{loopCreateJobQuestCompletionList()}
								</ul>
							</div>
						</div>
					</div>
					<div className={`option log ${AddToBagStore.logStepNumber == 0 ? 'hide' : 'show'}`}>
						<div className="step">{AddToBagStore.logStepNumber}</div>
						<div className="content">
							<div className="description">
								<h1>挑战笔记<div className={AddToBagStore.logIgnore ? 'grey' : 'red'} onClick={() => { AddToBagStore.updateLogIgnore(); }}>{AddToBagStore.logIgnore ? '已忽略此选项' : '我要忽略此选项'}</div></h1>
								<p>*挑战笔记的完成进度将会影响您计划的准确性，您也可以选择忽略此选项的设定，系统会为您进行自适应调整。</p>
								<p style={{ color: 'red' }}>*请留意：忽略此选项可能会造成理符限额的浪费，若您的理符限额告急，请确保填妥该部分设定。</p>
							</div>
							<div className={`selection ${AddToBagStore.logIgnore ? 'selection-ignore' : 'selection-show'}`}>
								<div className="progress">
									<h1>挑战笔记已完成进度</h1>
									<h2>（从上一个已过去的北京时间周二下午16时整开始直至现在）</h2>
									<div className="container">
										<img src="https://oss.coinaqrs.com/ffxiv/image/website/contents_note_window.png" className="background" />
										<img src="https://oss.coinaqrs.com/ffxivasset/061811_hr1.png" className="icon_1" style={{ opacity: `${AddToBagStore.logTypeProgress == 5 ? '1' : '.5'}` }} />
										<img src="https://oss.coinaqrs.com/ffxivasset/061811_hr1.png" className="icon_2" style={{ opacity: `${AddToBagStore.logTimesProgress == 20 ? '1' : '.5'}` }} />
										<div className="complete_text_1" style={{ opacity: `${AddToBagStore.logTypeProgress == 5 ? '1' : '0'}` }}>完成&nbsp;！</div>
										<div className="complete_text_2" style={{ opacity: `${AddToBagStore.logTimesProgress == 20 ? '1' : '0'}` }}>完成&nbsp;！</div>
										<div className="tick_1" style={{ opacity: `${AddToBagStore.logTypeProgress == 5 ? '1' : '0'}` }}>√</div>
										<div className="tick_2" style={{ opacity: `${AddToBagStore.logTimesProgress == 20 ? '1' : '0'}` }}>√</div>
										<div className="number_1"><input type="text" value={AddToBagStore.logTypeProgress} onChange={e => { AddToBagStore.bindLogTypeProgress(e) }} maxLength={2} />/5</div>
										<div className="number_2"><input type="text" value={AddToBagStore.logTimesProgress} onChange={e => { AddToBagStore.bindLogTimesProgress(e) }} maxLength={3} />/20</div>
										<div className="bar_1">
											<div className={`filling ${AddToBagStore.logTypeProgress == 5 ? 'complete' : ''}`} style={{ width: `${AddToBagStore.logTypeProgress / 5 * 100}%` }} />
										</div>
										<div className="bar_2">
											<div className={`filling ${AddToBagStore.logTimesProgress == 20 ? 'complete' : ''}`} style={{ width: `${AddToBagStore.logTimesProgress / 20 * 100}%` }} />
										</div>
									</div>
								</div>
								<div className="completion">
									<h1>曾完成过的理符任务类型</h1>
									<h2>（从上一个已过去的北京时间周二下午16时整开始直至现在）</h2>
									<ul>
										<li className={`box ${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 19) ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updataLogCompletion(event); }}>
											<img src={`https://oss.coinaqrs.com/ffxivasset/${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 19) ? '071045' : '071041'}_hr1.png`} />
											<h1>筹集委托</h1>
										</li>
										<li className={`box ${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 18) ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updataLogCompletion(event); }}>
											<img src={`https://oss.coinaqrs.com/ffxivasset/${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 18) ? '071045' : '071041'}_hr1.png`} />
											<h1>1-68/80-88级(大规模)制作委托</h1>
										</li>
										<li className={`box ${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 26) ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updataLogCompletion(event); }}>
											<img src={`https://oss.coinaqrs.com/ffxivasset/${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 26) ? '071045' : '071041'}_hr1.png`} />
											<h1>20-68级(大规模)批发委托</h1>
										</li>
										<li className={`box ${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 46) ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updataLogCompletion(event); }}>
											<img src={`https://oss.coinaqrs.com/ffxivasset/${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 46) ? '071045' : '071041'}_hr1.png`} />
											<h1>70-78级制作委托</h1>
										</li>
										<li className={`box ${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 47) ? 'global-effect-selected' : ''}`} onClick={event => { AddToBagStore.updataLogCompletion(event); }}>
											<img src={`https://oss.coinaqrs.com/ffxivasset/${arrayValueCheck(AddToBagStore.logTypeIdCompletion, 47) ? '071045' : '071041'}_hr1.png`} />
											<h1>70-78级批发委托</h1>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
					<div className={`option beginner ${AddToBagStore.beginnerStepNumber == 0 ? 'hide' : 'show'}`}>
						<div className="step">{AddToBagStore.beginnerStepNumber}</div>
						<div className="content">
							<div className="description">
								<h1>新人优待</h1>
								<p>*您的角色是否持有新人优待状态？</p>
							</div>
							<div className="selection">
								<div className={`box ${AddToBagStore.beginner == 1 ? 'global-effect-selected' : ''}`} onClick={(event) => { AddToBagStore.updateBeginner(event) }}>
									<h1>是</h1>
									<p>我的角色目前持有新人优待状态</p>
								</div>
								<div className={`box ${AddToBagStore.beginner == 2 ? 'global-effect-selected' : ''}`} onClick={(event) => { AddToBagStore.updateBeginner(event) }}>
									<h1>否</h1>
									<p>我的角色目前没有新人优待状态</p>
								</div>
							</div>
						</div>
					</div>
					<div className={`option cityonly ${AddToBagStore.cityonlyStepNumber == 0 ? 'hide' : 'show'}`}>
						<div className="step">{AddToBagStore.cityonlyStepNumber}</div>
						<div className="content">
							<div className="description">
								<h1>城内交接</h1>
								<p>*方案中存在50级以下的内容，是否需要为您设计成全部任务仅在城内交接？</p>
								<p style={{ color: 'red' }}>*请留意：仅城内交接可以节省执行任务的路途与时间，但可能会增加理符限额的消耗，若您的理符限额告急，请选“否”。</p>
								<p style={{ color: 'red' }}>*若您选择“否”，则需要在确认订单前完成2.0野外地区理符开放任务。</p>
								<p style={{ color: 'red' }}>*需要注意的是，进行理符开放任务也是需要消耗理符限额的，请自行斟酌。</p>
							</div>
							<div className="selection">
								<div className={`box ${AddToBagStore.cityonly == 1 ? 'global-effect-selected' : ''}`} onClick={(event) => { AddToBagStore.updateCityonly(event) }}>
									<h1>是</h1>
									<p>请为我设计为仅在城内交接任务的方案</p>
								</div>
								<div className={`box ${AddToBagStore.cityonly == 2 ? 'global-effect-selected' : ''}`} onClick={(event) => { AddToBagStore.updateCityonly(event) }}>
									<h1>否</h1>
									<p>无需设计为仅在城内交接任务的方案</p>
								</div>
							</div>
						</div>
					</div>
					<div className="line"></div>
					<div className="add-to-bag">
						<div className="estimate-price">
							<img src="https://oss.coinaqrs.com/ffxivasset/065002_hr1.png" />
							<div>
								<div className="detail">{AddToBagStore.productName}：{AddToBagStore.productDescription}</div>
								<div className="price">GILS&nbsp;&nbsp;{AddToBagStore.price == 0 ? '- - -' : AddToBagStore.price.toLocaleString()}</div>
								<div className="subtitle">商品价格</div>
							</div>
						</div>
						<div className="confirm-button-group">
							<button className={`confirm-button ${AddToBagStore.confirmAvailable ? 'confirm-button-available' : 'confirm-button-not-available'}`} onClick={addToBag}>添加至购物袋</button>
							<p className={`${AddToBagStore.confirmAvailable || AddToBagStore.confirming ? 'hidden' : ''}`}>请先按照提示完成订单内容</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
});