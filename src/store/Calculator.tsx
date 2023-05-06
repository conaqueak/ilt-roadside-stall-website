import { makeAutoObservable } from "mobx";
import variable from '../../variable.json';

import DatasetStore from './Dataset';

import deepCopy from "../utils/deepCopy";

const jobReference = variable.JOB_REFERENCE;
const jobQuestReference = variable.JOB_QUEST_REFERENCE;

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

	updateConfigurationConfirmAvailable = () => {
		if (!this.configurationJobQuestAllRequired && this.configurationJobQuestRequirement.length == 0) {
			this.configurationConfirmAvailable = false;
			return;
		}
		this.configurationConfirmAvailable = true;
	}
}

export default new Calculator();