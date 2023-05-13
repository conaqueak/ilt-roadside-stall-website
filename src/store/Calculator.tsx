import { makeAutoObservable } from "mobx";
import axios from "axios";

import config from '../../config.json';
import variable from '../../variable.json';

import DatasetStore from './Dataset';

import deepCopy from "../utils/deepCopy";
import * as questCalculator from '../ts/questCalculator';

const jobReference = variable.JOB_REFERENCE;
const jobQuestReference = variable.JOB_QUEST_REFERENCE;
const leveQuestTypeReference = variable.LEVE_QUEST_TYPE_REFERENCE;
const productTypeReference = variable.PRODUCT_TYPE_REFERENCE;

class Calculator {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	displayComponent = 'Configuration'; // 当前展示的组件名称

	updateDisplayComponent = (name: string) => {
		this.displayComponent = name;
	}

	// 配置板 Configuration
	configurationMode = 'leve'; // 配置板的生成模式（leve = 仅理符任务，job = 仅职业任务， leve-and-job = 理符/职业任务组合）

	configurationJobId = 1; // 配置板的所选职业id（1 = 刻木匠，2 = 锻铁匠 ... 8 = 烹调师）
	configurationJobName = '刻木匠'; // 配置板的所选职业名称

	configurationLevelCurrent = 1; // 配置板的起始等级
	configurationExpCurrent = 0; // 配置板的起始经验值
	configurationExpToNextCurrent = 300; // 配置板的起始升级经验值
	configurationLevelTarget = 90; // 配置板的目标等级
	configurationExpTarget: string | number = '-'; // 配置板的目标经验值
	configurationExpToNextTarget: string | number = '-'; // 配置板的目标升级经验值

	configurationLogIgnore = true; // 是否忽略配置板的挑战笔记选项
	configurationLogTimesProgress = 0; // 配置板的挑战笔记次数进度
	configurationLogTypeProgress = 0; // 配置板的挑战笔记种类进度
	configurationLogTypeIdCompletion: Array<any> = []; // 配置板的挑战笔记已完成种类id清单

	configurationJobQuestAllRequired = true; // 配置板的是否需要计算所有职业任务选项
	configurationJobQuestRequirement: Array<Array<any>> = []; // 配置板的所需计算的职业任务清单

	configurationBeginner = false; // 配置板的新人优待加持选项
	configurationCityOnly = true; // 配置板的仅限城内交接选项

	configurationConfirmAvailable = true; // 配置板的生成计划表按钮是否可用

	// 配置板 Configuration
	resetAllConfiguration = () => {
		this.configurationJobId = 1; // 配置板的所选职业id（1 = 刻木匠，2 = 锻铁匠 ... 8 = 烹调师）
		this.configurationJobName = '刻木匠'; // 配置板的所选职业名称

		this.configurationLevelCurrent = 1; // 配置板的起始等级
		this.configurationExpCurrent = 0; // 配置板的起始经验值
		this.configurationExpToNextCurrent = 300; // 配置板的起始升级经验值
		this.configurationLevelTarget = 90; // 配置板的目标等级
		this.configurationExpTarget = '-'; // 配置板的目标经验值
		this.configurationExpToNextTarget = '-'; // 配置板的目标升级经验值

		this.configurationLogIgnore = true; // 是否忽略配置板的挑战笔记选项
		this.configurationLogTimesProgress = 0; // 配置板的挑战笔记次数进度
		this.configurationLogTypeProgress = 0; // 配置板的挑战笔记种类进度
		this.configurationLogTypeIdCompletion = []; // 配置板的挑战笔记已完成种类id清单

		this.configurationJobQuestAllRequired = true; // 配置板的是否需要计算所有职业任务选项
		this.configurationJobQuestRequirement = []; // 配置板的所需计算的职业任务清单

		this.configurationBeginner = false; // 配置板的新人优待加持选项
		this.configurationCityOnly = true; // 配置板的仅限城内交接选项

		this.configurationConfirmAvailable = true; // 配置板的生成计划表按钮是否可用
	}

	updateConfigurationMode = (mode: string) => {
		this.configurationMode = mode;
		this.resetAllConfiguration();
	}

	updateConfigurationJob = (job: number) => {
		this.configurationJobId = job;
		for (let i in jobReference) {
			if (job == jobReference[i][0]) {
				this.configurationJobName = jobReference[i][1] as string;
			}
		}
	}

	bindConfigurationLevelCurrent = (event: any) => {
		let value = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (!value || value < 1) {
			value = 1;
		} else if (value > this.configurationLevelTarget) {
			value = this.configurationLevelTarget - 1;
		}
		this.configurationLevelCurrent = value;
		this.updateConfigurationExpToNextCurrent();
		this.updateConfigurationExpCurrent();
		if (
			this.configurationLevelCurrent >= 80
		) this.configurationBeginner = false;
		if (
			this.configurationLevelCurrent >= 50
		) this.configurationCityOnly = false;
	}
	bindConfigurationExpCurrent = (event: any) => {
		let value = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (!value || value < 0) {
			value = 0;
		} else if (value >= this.configurationExpToNextCurrent) {
			value = this.configurationExpToNextCurrent - 1;
		}
		this.configurationExpCurrent = value;
	}
	updateConfigurationExpCurrent = () => {
		if (this.configurationExpCurrent >= this.configurationExpToNextCurrent) {
			this.configurationExpCurrent = this.configurationExpToNextCurrent - 1;
		}
	}
	updateConfigurationExpToNextCurrent = () => {
		for (let i in DatasetStore.ParamGrow) {
			if (DatasetStore.ParamGrow[i].level == this.configurationLevelCurrent) {
				this.configurationExpToNextCurrent = DatasetStore.ParamGrow[i].to_next_exp;
				break;
			}
		}
	}

	bindConfigurationLevelTarget = (event: any) => {
		let value = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (!value) {
			value = 1;
		} else if (value > 90) {
			value = 90;
		}
		this.configurationLevelTarget = value;
		this.updateConfigurationExpToNextTarget();
		this.updateConfigurationExpTarget();
		this.clearConfigurationJobQuestRequirement();
	}
	checkonfigurationLevelTarget = () => {
		if (this.configurationLevelTarget <= this.configurationLevelCurrent) {
			this.configurationLevelTarget = this.configurationLevelCurrent + 1;
		}
		this.updateConfigurationExpToNextTarget();
		this.updateConfigurationExpTarget();
		this.clearConfigurationJobQuestRequirement();
	}
	bindConfigurationExpTarget = (event: any) => {
		let value: string | number = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (this.configurationLevelTarget != 90) {
			if (!value || value < 0) {
				value = 0;
			} else if (typeof this.configurationExpToNextTarget == 'number' && value >= this.configurationExpToNextTarget) {
				value = this.configurationExpToNextTarget - 1;
			}
		} else {
			value = '-';
		}
		this.configurationExpTarget = value;
	}
	updateConfigurationExpTarget = () => {
		if (this.configurationLevelTarget == 90) {
			this.configurationExpTarget = '-';
		} else if (this.configurationExpTarget == '-') {
			this.configurationExpTarget = 0;
		} else if (this.configurationExpTarget >= this.configurationExpToNextTarget && typeof this.configurationExpToNextTarget == 'number') {
			this.configurationExpTarget = this.configurationExpToNextTarget - 1;
		}
	}
	updateConfigurationExpToNextTarget = () => {
		for (let i in DatasetStore.ParamGrow) {
			if (DatasetStore.ParamGrow[i].level == this.configurationLevelTarget) {
				if (this.configurationLevelTarget == 90) {
					this.configurationExpToNextTarget = '-';
				} else {
					this.configurationExpToNextTarget = DatasetStore.ParamGrow[i].to_next_exp;
				}
				break;
			}
		}
	}

	updateConfigurationLogIgnore = (boolean?: boolean) => {
		if (boolean == undefined) {
			this.configurationLogIgnore = this.configurationLogIgnore ? false : true;
		} else {
			this.configurationLogIgnore = boolean;
		}
	}
	bindConfigurationLogTimesProgress = (event: any) => {
		let value = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (!value || value < 0) {
			value = 0;
		} else if (value > 20) {
			value = 20;
		}
		this.configurationLogTimesProgress = value;
		this.updateConfigurationLogTimesProgress();
	}
	updateConfigurationLogTimesProgress = () => {
		if (this.configurationLogTimesProgress < this.configurationLogTypeIdCompletion.length) {
			this.configurationLogTimesProgress = this.configurationLogTypeIdCompletion.length;
		}
	}
	bindConfigurationLogTypeProgress = (event: any) => {
		let value = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (!value || value < 0) {
			value = 0;
		} else if (value > 5) {
			value = 5;
		}
		this.configurationLogTypeProgress = value;
		this.updateConfigurationLogTypeProgress();
	}
	updateConfigurationLogTypeProgress = () => {
		if (this.configurationLogTypeProgress < this.configurationLogTypeIdCompletion.length) {
			this.configurationLogTypeProgress = this.configurationLogTypeIdCompletion.length;
		}
	}
	updateConfigurationLogTypeIdCompletion = (id: number) => {
		let completion = deepCopy(this.configurationLogTypeIdCompletion);
		if (completion.includes(id)) {
			completion.splice(completion.indexOf(id), 1);
		} else {
			completion.push(id);
		}
		this.configurationLogTypeIdCompletion = completion;
		this.updateConfigurationLogTimesProgress();
		this.updateConfigurationLogTypeProgress();
	}

	updateConfigurationJobQuestAllRequired = (boolean?: boolean) => {
		if (boolean == undefined) {
			this.configurationJobQuestAllRequired = this.configurationJobQuestAllRequired ? false : true;
		} else {
			this.configurationJobQuestAllRequired = boolean;
		}
		this.updateConfigurationConfirmAvailable();
	}
	updateConfigurationJobQuestRequirement = (level: any, itemRequired: any) => {
		let requirement = deepCopy(this.configurationJobQuestRequirement);
		let found = false;
		let i = 0;
		for (; i < requirement.length; i++) {
			if (level == requirement[i][0] && itemRequired == requirement[i][1]) {
				found = true;
				break;
			}
		}
		if (found) {
			requirement.splice(i, 1);
		} else {
			requirement.push([level, itemRequired]);
		}
		this.configurationJobQuestRequirement = requirement;
		this.updateConfigurationConfirmAvailable();
	}
	updateConfigurationJobQuestRequirementReverseContinuous = (level: any, itemRequired: any) => {
		let requirement: Array<Array<any>> = [];
		for (let i = jobQuestReference.length - 1; i >= 0; i--) {
			if (typeof jobQuestReference[i][0] === "number" && Number(jobQuestReference[i][0]) > this.configurationLevelTarget) {
				continue;
			} else if (jobQuestReference[i][0] != level || jobQuestReference[i][1] != itemRequired) {
				requirement.push([jobQuestReference[i][0], jobQuestReference[i][1]]);
			} else {
				const requirementCopy = deepCopy(this.configurationJobQuestRequirement);
				let existence = false;
				for (let j = 0; j < requirementCopy.length; j++) {
					if (level == requirementCopy[j][0] && itemRequired == requirementCopy[j][1]) {
						existence = true;
						break;
					}
				}
				if (!existence) requirement.push([level, itemRequired]);
				break;
			}
		}
		this.configurationJobQuestRequirement = requirement;
		this.updateConfigurationConfirmAvailable();
	}
	clearConfigurationJobQuestRequirement = () => {
		this.configurationJobQuestRequirement = [];
		this.updateConfigurationConfirmAvailable();
	}

	updateConfigurationBeginner = (boolean?: boolean) => {
		if (this.configurationLevelCurrent >= 80) return false;
		if (boolean == undefined) {
			this.configurationBeginner = this.configurationBeginner ? false : true;
		} else {
			this.configurationBeginner = boolean;
		}
	}
	updateConfigurationCityOnly = (boolean?: boolean) => {
		if (this.configurationLevelCurrent >= 50) return false;
		if (boolean == undefined) {
			this.configurationCityOnly = this.configurationCityOnly ? false : true;
		} else {
			this.configurationCityOnly = boolean;
		}
	}

	updateConfigurationConfirmAvailable = () => {
		if (!this.configurationJobQuestAllRequired && this.configurationJobQuestRequirement.length == 0) {
			this.configurationConfirmAvailable = false;
			return;
		}
		this.configurationConfirmAvailable = true;
	}

	generateSchedule = () => {
		// 准备参数对象，先放置公共参数
		let paramObject = {
			mode: this.configurationMode,
			jobId: this.configurationJobId
		}

		// 为 leve 和 leve-and-job 添加独有参数
		if (this.configurationMode != 'job') {
			Object.assign(paramObject, {
				levelCurrent: this.configurationLevelCurrent,
				expCurrent: this.configurationExpCurrent,
				levelTarget: this.configurationLevelTarget,
				expTarget: typeof this.configurationExpTarget == 'string' ? 0 : this.configurationExpTarget,
				logIgnore: this.configurationLogIgnore,
				logTimesProgress: this.configurationLogTimesProgress,
				logTypeProgress: this.configurationLogTypeProgress,
				logTypeIdCompletion: deepCopy(this.configurationLogTypeIdCompletion),
				beginner: this.configurationBeginner,
				cityOnly: this.configurationCityOnly
			})
		}

		// 为 job 和 leve-and-job 添加独有参数
		if (this.configurationMode != 'leve') {
			Object.assign(paramObject, {
				jobQuestAllRequired: this.configurationJobQuestAllRequired,
				jobQuestRequirement: this.configurationJobQuestRequirement
			})
		}

		// 开始计算
		this.scheduleQuestObject = questCalculator.getQuestList(paramObject);
		this.updateScheduleInformation();
		this.updateDisplayComponent('Schedule');
	}

	// 计划表 Schedule
	scheduleQuestObject: any;
	scheduleQuestList: Array<any> = [];

	scheduleOrderType = ''; // 计划表中的订单类型
	scheduleJobName = ''; // 计划表中的对象职业名称
	scheduleTotalGilReward = 0; // 计划表中的总金币奖励
	scheduleStorageSpace = 0; // 计划表中的占用空间
	scheduleAllowanceCost = 0; // 计划表中的理符任务受理限额
	scheduleLevelCurrent = ''; // 计划表中的起始等级
	scheduleLevelTarget = ''; // 计划表中的目标等级
	scheduleTotalExpReward = 0; // 计划表中的总经验值奖励
	scheduleTotalExpOverflow = 0; // 计划表中的总经验值溢出
	scheduleLogTypeProgress = 0; // 计划表中的挑战笔记种类进度
	scheduleLogTimesProgress = 0; // 计划表中的挑战笔记次数进度
	scheduleLogTypeNameCompletion: any = []; // 计划表中的挑战笔记已完成种类

	updateScheduleInformation = () => {
		// scheduleQuestList
		this.scheduleQuestList = this.scheduleQuestObject.questList;
		// scheduleOrderType
		if (this.configurationMode == 'leve') {
			this.scheduleOrderType = '理符任务独立包';
		} else if (this.configurationMode == 'job') {
			this.scheduleOrderType = '职业任务独立包';
		} else {
			this.scheduleOrderType = '理符/职业任务组合包';
		}
		// scheduleJobName
		this.scheduleJobName = this.configurationJobName;
		// scheduleGilReward
		this.scheduleTotalGilReward = this.scheduleQuestObject.totalGilReward;
		// scheduleStorageSpace
		this.scheduleStorageSpace = questCalculator.getStorageSpaceByQuestList(this.scheduleQuestList);
		// scheduleAllowanceCost
		this.scheduleAllowanceCost = this.scheduleQuestObject.totalAllowanceCost;
		// scheduleLevelCurrent
		this.scheduleLevelCurrent = `${this.configurationLevelCurrent}级 (${this.configurationExpCurrent.toLocaleString()}/${this.configurationExpToNextCurrent.toLocaleString()})`;
		// scheduleLevelTarget
		if (this.configurationLevelTarget == 90) {
			this.scheduleLevelTarget = `${this.configurationLevelTarget}级 (-/-)`;
		} else {
			this.scheduleLevelTarget = `${this.configurationLevelTarget}级 (${this.configurationExpTarget.toLocaleString()}/${this.configurationExpToNextTarget.toLocaleString()})`;
		}
		// scheduleTotalExpReward
		this.scheduleTotalExpReward = this.scheduleQuestObject.totalExpReward;
		// scheduleTotalExpOverflow
		this.scheduleTotalExpOverflow = this.scheduleQuestObject.totalExpOverflow;
		// scheduleLogTypeProgress
		this.scheduleLogTypeProgress = this.scheduleQuestObject.logTypeProgress;
		// scheduleLogTimesProgress
		this.scheduleLogTimesProgress = this.scheduleQuestObject.logTimesProgress;
		// scheduleLogTypeNameCompletion
		let completion = [];
		for (let i in this.scheduleQuestObject.logTypeIdCompletion) {
			for (let j in leveQuestTypeReference) {
				if (this.scheduleQuestObject.logTypeIdCompletion[i] == leveQuestTypeReference[j][0]) {
					completion.push(leveQuestTypeReference[j][1]);
					break;
				}
			}
		}
		this.scheduleLogTypeNameCompletion = completion;
	}
	exportScheduleQuestListAsLisbeth = () => {
		let note = '';
		for (let i in productTypeReference) {
			if (this.configurationMode == productTypeReference[i][0]) {
				note = productTypeReference[i][1];
				break;
			}
		}
		if (this.configurationMode != 'job') {
			note += ` ${this.configurationLevelCurrent}→${this.configurationLevelTarget}级`;
		}
		questCalculator.exportQuestListAsLisbeth(this.scheduleQuestList, this.configurationJobId, note);
	}

	// 订单选择
	selectionSearchResult: Array<any> = [];

	updateSelectionSearchResult = (orderId: string = '') => {
		axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/get_order_list`, {
			orderId: orderId
		})
			.then(response => {
				this.selectionSearchResult = response.data;
				// console.log(response.data);
			})
			.catch(error => {
				console.log(error);
			});
	}

	generateScheduleForOrder = async (object: any) => {
		this.configurationMode = object.type;
		this.configurationJobId = object.job_id;

		if (this.configurationMode != 'job') {
			this.configurationLevelCurrent = object.level_current;
			this.configurationExpCurrent = object.exp_current;
			this.configurationLevelTarget = object.level_target;
			this.configurationExpTarget = object.exp_target;
			this.configurationLogIgnore = object.log_ignore == 1 ? true : false;
			this.configurationLogTimesProgress = object.log_times_progress;
			this.configurationLogTypeProgress = object.log_type_progress;
			let logTypeIdCompletion = String(object.log_type_id_completed_list).split(',');
			let newLogTypeIdCompletion = [];
			for (let i in logTypeIdCompletion) {
				newLogTypeIdCompletion.push(Number(logTypeIdCompletion[i]));
			}
			this.configurationLogTypeIdCompletion = newLogTypeIdCompletion;
			this.configurationBeginner = object.beginner_effect == 1 ? true : false;
			this.configurationCityOnly = object.city_only == 1 ? true : false;
		}

		if (this.configurationMode != 'leve') {
			this.configurationJobQuestAllRequired = object.job_quest_require_all == 1 ? true : false;
			let jobQuestRequirement = [];
			for (let i in object.job_quest_requirement_list) {
				jobQuestRequirement.push([object.job_quest_requirement_list[i].level, object.job_quest_requirement_list[i].itemRequired]);
			}
			this.configurationJobQuestRequirement = jobQuestRequirement;
		}

		// 开始计算
		await this.generateSchedule();
		await axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/upload_schedule`, {
			schedule: JSON.stringify(this.scheduleQuestList),
			productId: object.product_id
		})
			.then(response => {
				// console.log(response);
			})
			.catch(error => {
				console.log(error);
			})
	}

	updateOrderStatus = (orderId: string) => {
		axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/update_order_status`, {
			orderId: orderId
		})
			.then(response => {
				// console.log(response);
			})
			.catch(error => {
				console.log(error);
			})
	}

	updateProductStatus = (productId: string) => {
		axios.post(`${config.SERVER_API_URL_PREFIX}/transaction/update_product_status`, {
			productId: productId
		})
			.then(response => {
				// console.log(response);
				this.updateSelectionSearchResult();
			})
			.catch(error => {
				console.log(error);
			})
	}
}

export default new Calculator();