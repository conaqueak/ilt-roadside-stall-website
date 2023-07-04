import * as React from 'react';
import { observer } from 'mobx-react';

import config from '../../../config.json';
import variable from '../../../variable.json';

import deepCopy from '../../utils/deepCopy';

import CalculatorStore from '../../store/Calculator';

const jobQuestReference = variable.JOB_QUEST_REFERENCE;

export default observer(function Configuration(props: any) {
	React.useEffect(() => {

	}, []);

	function generateTitle() {
		let title = `${CalculatorStore.configurationJobName}`;
		if (CalculatorStore.configurationMode != 'job') {
			title += ` ${CalculatorStore.configurationLevelCurrent}→${CalculatorStore.configurationLevelTarget}级`;
			let bracket: Array<string> | string = [];
			if (CalculatorStore.configurationBeginner) {
				bracket.push('新人优待');
			}
			if (CalculatorStore.configurationCityOnly) {
				bracket.push('城内交接');
			}
			if (bracket.length > 0) {
				bracket = `（${bracket.join('、')}）`;
			}
			title += bracket;
		}
		return (
			<>
				<img src={`${config.IMAGE_URL_PREFIX}/07681${CalculatorStore.configurationJobId}_hr1.png`} />
				<div>
					<h1>{title}</h1>
					<h2>当前已选择</h2>
				</div>
			</>
		);
	}

	function generateJobQuestList(type: string) {
		let view: any = [];
		function checkExsitence(level: any, itemRequired: any) {
			const requirement = deepCopy(CalculatorStore.configurationJobQuestRequirement);
			for (let i = 0; i < requirement.length; i++) {
				if (level == requirement[i][0] && itemRequired == requirement[i][1]) {
					return true;
				}
			}
			return false;
		}
		if (type == 'requirement') {
			for (let i = 0; i < jobQuestReference.length; i++) {
				view.push(
					<li className={checkExsitence(jobQuestReference[i][0], jobQuestReference[i][1]) ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJobQuestRequirement(jobQuestReference[i][0], jobQuestReference[i][1]) }}>
						<img src={`${config.IMAGE_URL_PREFIX}/071141_hr1.png`} />
						<h1>{jobQuestReference[i][0]}级{!jobQuestReference[i][1] ? '分界' : ''}任务</h1>
					</li>
				);
			}
		} else {
			for (let i = 0; i < jobQuestReference.length; i++) {
				if (Number(jobQuestReference[i][0]) > CalculatorStore.configurationLevelTarget) break;
				view.push(
					<li className={checkExsitence(jobQuestReference[i][0], jobQuestReference[i][1]) ? '' : 'global-option-selected'} onClick={() => { CalculatorStore.updateConfigurationJobQuestRequirementReverseContinuous(jobQuestReference[i][0], jobQuestReference[i][1]) }}>
						<img src={`${config.IMAGE_URL_PREFIX}/071141_hr1.png`} />
						<h1>{jobQuestReference[i][0]}级{!jobQuestReference[i][1] ? '分界' : ''}任务</h1>
					</li>
				);
			}
		}
		return view;
	}

	return (
		<div className="configuration">
			<div className="sidebar">
				<ul className="top-group">
					<li><span className="iconfont-download-cloud" />装载市场布告板实时数据</li>
					<li onClick={() => { CalculatorStore.resetAllConfiguration() }}><span className="iconfont-arrow-clockwise" />配置初始化</li>
				</ul>
				<ul className="bottom-group">
					<li><span className="iconfont-box-seam" />当前职业成品备货清单</li>
					<li><span className="iconfont-box-seam" />所有职业素材备货清单</li>
					<li onClick={() => { CalculatorStore.updateDisplayComponent('Selection') }}><span className="iconfont-box2-heart" />为现有订单生成计划表</li>
				</ul>
			</div>
			<div className="content">
				<div className="mode">
					<div className={CalculatorStore.configurationMode == 'leve' ? 'selected' : ''} onClick={() => { CalculatorStore.updateConfigurationMode('leve') }}>仅理符任务</div>
					<div className={CalculatorStore.configurationMode == 'job' ? 'selected' : ''} onClick={() => { CalculatorStore.updateConfigurationMode('job') }}>仅职业任务</div>
					<div className={CalculatorStore.configurationMode == 'leve-and-job' ? 'selected' : ''} onClick={() => { CalculatorStore.updateConfigurationMode('leve-and-job') }}>理符/职业任务组合</div>
				</div>
				<div className="title">
					{generateTitle()}
				</div>
				<div className="job">
					<div className="tag">
						<div className="label">
							<img src={`${config.IMAGE_URL_PREFIX}/114010_hr1.png`} />
							<h1>职业</h1>
						</div>
					</div>
					<div className="content">
						<ul>
							<li className={CalculatorStore.configurationJobId == 1 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(1) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062502_hr1.png`} />
								<p>刻木匠</p>
							</li>
							<li className={CalculatorStore.configurationJobId == 2 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(2) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062503_hr1.png`} />
								<p>锻铁匠</p>
							</li>
							<li className={CalculatorStore.configurationJobId == 3 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(3) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062504_hr1.png`} />
								<p>铸甲匠</p>
							</li>
							<li className={CalculatorStore.configurationJobId == 4 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(4) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062505_hr1.png`} />
								<p>雕金匠</p>
							</li>
							<li className={CalculatorStore.configurationJobId == 5 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(5) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062506_hr1.png`} />
								<p>制革匠</p>
							</li>
							<li className={CalculatorStore.configurationJobId == 6 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(6) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062507_hr1.png`} />
								<p>裁衣匠</p>
							</li>
							<li className={CalculatorStore.configurationJobId == 7 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(7) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062508_hr1.png`} />
								<p>炼金术士</p>
							</li>
							<li className={CalculatorStore.configurationJobId == 8 ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationJob(8) }}>
								<img src={`${config.IMAGE_URL_PREFIX}/062509_hr1.png`} />
								<p>烹调师</p>
							</li>
						</ul>
					</div>
				</div>
				<div className={`level ${CalculatorStore.configurationMode == 'job' ? 'global-chunk-hide' : ''}`}>
					<div className="tag">
						<div className="label">
							<img src={`${config.IMAGE_URL_PREFIX}/065001_hr1.png`} />
							<h1>等级</h1>
						</div>
					</div>
					<div className="content">
						<div>
							<input className="level" type="text" value={CalculatorStore.configurationLevelCurrent} onChange={event => { CalculatorStore.bindConfigurationLevelCurrent(event) }} />
							&nbsp;级（&nbsp;
							<input className="exp" type="text" value={CalculatorStore.configurationExpCurrent} onChange={event => { CalculatorStore.bindConfigurationExpCurrent(event) }} />
							&nbsp;/&nbsp;
							<p>{CalculatorStore.configurationExpToNextCurrent.toLocaleString()}</p>
							&nbsp;）
						</div>
						<div className="arrow">→</div>
						<div>
							<input className="level" type="text" value={CalculatorStore.configurationLevelTarget} onChange={event => { CalculatorStore.bindConfigurationLevelTarget(event) }} onBlur={() => { CalculatorStore.checkonfigurationLevelTarget() }} />
							&nbsp;级（&nbsp;
							<input className="exp" type="text" value={CalculatorStore.configurationExpTarget} onChange={event => { CalculatorStore.bindConfigurationExpTarget(event) }} />
							&nbsp;/&nbsp;
							<p>{CalculatorStore.configurationExpToNextTarget.toLocaleString()}</p>
							&nbsp;）
						</div>
					</div>
				</div>
				<div className={`log ${CalculatorStore.configurationMode == 'job' ? 'global-chunk-hide' : ''}`}>
					<div className="tag">
						<div className="label">
							<img src={`${config.IMAGE_URL_PREFIX}/061435_hr1.png`} />
							<h1>挑战笔记</h1>
						</div>
						<div className={`switch ${CalculatorStore.configurationLogIgnore ? '' : 'global-switch-off'}`} onClick={() => { CalculatorStore.updateConfigurationLogIgnore() }}>{CalculatorStore.configurationLogIgnore ? '不考虑挑战笔记' : '考虑挑战笔记'}</div>
					</div>
					<div className={`content ${CalculatorStore.configurationLogIgnore ? 'global-chunk-hide' : ''}`}>
						<div className="progress">
							<div>
								<h1>已完成次数</h1>
								<p><input type="text" value={CalculatorStore.configurationLogTimesProgress} onChange={event => { CalculatorStore.bindConfigurationLogTimesProgress(event) }} />&nbsp;/&nbsp;20</p>
							</div>
							<div>
								<h1>已完成种类</h1>
								<p><input type="text" value={CalculatorStore.configurationLogTypeProgress} onChange={event => { CalculatorStore.bindConfigurationLogTypeProgress(event) }} />&nbsp;/&nbsp;5</p>
							</div>
						</div>
						<div className="completion">
							<ul>
								<li className={CalculatorStore.configurationLogTypeIdCompletion.includes(19) ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationLogTypeIdCompletion(19) }}>
									<img src={`${config.IMAGE_URL_PREFIX}/071041_hr1.png`} />
									<h1>筹集委托</h1>
								</li>
								<li className={CalculatorStore.configurationLogTypeIdCompletion.includes(18) ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationLogTypeIdCompletion(18) }}>
									<img src={`${config.IMAGE_URL_PREFIX}/071041_hr1.png`} />
									<h1>1-68/80-88级(大规模)制作委托</h1>
								</li>
								<li className={CalculatorStore.configurationLogTypeIdCompletion.includes(26) ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationLogTypeIdCompletion(26) }}>
									<img src={`${config.IMAGE_URL_PREFIX}/071041_hr1.png`} />
									<h1>20-68级(大规模)批发委托</h1>
								</li>
								<li className={CalculatorStore.configurationLogTypeIdCompletion.includes(46) ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationLogTypeIdCompletion(46) }}>
									<img src={`${config.IMAGE_URL_PREFIX}/071041_hr1.png`} />
									<h1>70-78级制作委托</h1>
								</li>
								<li className={CalculatorStore.configurationLogTypeIdCompletion.includes(47) ? 'global-option-selected' : ''} onClick={() => { CalculatorStore.updateConfigurationLogTypeIdCompletion(47) }}>
									<img src={`${config.IMAGE_URL_PREFIX}/071041_hr1.png`} />
									<h1>70-78级批发委托</h1>
								</li>
							</ul>
						</div>
					</div>
				</div>
				<div className={`quest-requirement ${CalculatorStore.configurationMode != 'job' ? 'global-chunk-hide' : ''}`}>
					<div className="tag">
						<div className="label">
							<img src={`${config.IMAGE_URL_PREFIX}/071142_hr1.png`} />
							<h1>职业任务</h1>
						</div>
						<div className={`switch ${CalculatorStore.configurationJobQuestAllRequired ? '' : 'global-switch-off'}`} onClick={() => { CalculatorStore.updateConfigurationJobQuestAllRequired() }}>{CalculatorStore.configurationJobQuestAllRequired ? '已选择计算全部任务' : '仅选择计算部分任务'}</div>
					</div>
					<div className={`content ${CalculatorStore.configurationJobQuestAllRequired ? 'global-chunk-hide' : ''}`}>
						<ul>
							{generateJobQuestList('requirement')}
						</ul>
					</div>
				</div>
				<div className={`quest-completion ${CalculatorStore.configurationMode != 'leve-and-job' ? 'global-chunk-hide' : ''}`}>
					<div className="tag">
						<div className="label">
							<img src={`${config.IMAGE_URL_PREFIX}/071142_hr1.png`} />
							<h1>职业任务</h1>
						</div>
						<div className={`switch ${CalculatorStore.configurationJobQuestAllRequired ? '' : 'global-switch-off'}`} onClick={() => { CalculatorStore.updateConfigurationJobQuestAllRequired() }}>{CalculatorStore.configurationJobQuestAllRequired ? '没有完成过任何任务' : '已完成过部分任务'}</div>
					</div>
					<div className={`content ${CalculatorStore.configurationJobQuestAllRequired ? 'global-chunk-hide' : ''}`}>
						<ul>
							{generateJobQuestList('completion')}
						</ul>
					</div>
				</div>
				<div className={`other ${CalculatorStore.configurationMode == 'job' ? 'global-chunk-hide' : ''}`}>
					<div className="tag">
						<div className="label">
							<img src={`${config.IMAGE_URL_PREFIX}/071042_hr1.png`} />
							<h1>其他选项</h1>
						</div>
					</div>
					<div className="content">
						<div className={`${CalculatorStore.configurationBeginner ? 'global-option-selected' : ''} ${CalculatorStore.configurationLevelCurrent < 80 ? '' : 'global-option-disabled'}`} onClick={() => { CalculatorStore.updateConfigurationBeginner() }}><img src={`${config.IMAGE_URL_PREFIX}/016227_hr1.png`} />新人优待加持</div>
						<div className={`${CalculatorStore.configurationCityOnly ? 'global-option-selected' : ''} ${CalculatorStore.configurationLevelCurrent < 50 ? '' : 'global-option-disabled'}`} onClick={() => { CalculatorStore.updateConfigurationCityOnly() }}><img src={`${config.IMAGE_URL_PREFIX}/016208_hr1.png`} />仅限城内交接</div>
					</div>
				</div>
				<button className={!CalculatorStore.configurationConfirmAvailable ? 'disabled' : ''} onClick={() => { CalculatorStore.generateSchedule() }}><span className="iconfont-table" />生成计划表</button>
			</div>
		</div>
	);
});