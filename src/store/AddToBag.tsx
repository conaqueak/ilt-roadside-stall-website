import { makeAutoObservable } from "mobx";

import variable from '../../variable.json';

import DatasetStore from './Dataset';
import ShoppingBagStore from './ShoppingBag';

import deepCopy from "../utils/deepCopy";
import { arrayValueCheck } from "../utils/equalCheck";

const jobQuestReference = variable.JOB_QUEST_REFERENCE;
const leveQuestTypeReference = variable.LEVE_QUEST_TYPE_REFERENCE;

class Customization {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	orderType = 'leve'; // 当前页面类型（leve = 理符独立，job = 职业独立，leve-and-job = 组合）
	orderMode = 'preset'; // 当前页面模式（preset = 预设，customization = 定制）

	jobStepNumber = 0; // “职业设定”所处的步骤顺序数字
	levelStepNumber = 0; // “等级设定”所处的步骤顺序数字
	jobQuestRequirementStepNumber = 0; // “所需职业任务设定”所处的步骤顺序数字
	jobQuestCompletionStepNumber = 0; // “已完成职业任务设定”所处的步骤顺序数字
	logStepNumber = 0; // “挑战笔记设定”所处的步骤顺序数字
	beginnerStepNumber = 0; // “新人优待设定”所处的步骤顺序数字
	cityonlyStepNumber = 0; // “城内交接设定”所处的步骤顺序数字

	jobIdSelected = 0; // 已选职业ID（0 = 未选择，1-8 = 已选择）
	jobNameSelected = '未选择职业'; // 已选职业名称
	levelCurrent = 1; // 当前等级
	expCurrent = 0; // 当前经验值
	expCurrentToNext = 300; // 当前等级升级所需经验值
	levelTarget = 90; // 目标等级
	expTarget: number | string = '-'; // 目标经验值
	expTargetToNext: number | string = '-'; // 目标等级升级所需经验值

	jobQuestAllRequired = true; // 是否需要所有的职业任务
	jobQuestRequirement: any = []; // 需要的职业任务清单
	jobQuestRequirementOrder: any = [];  // 需要的职业任务序号清单
	jobQuestList: any = []; // 当前职业的所有职业任务

	logIgnore = false; // 忽略挑战笔记设定（true = 忽略，false = 不忽略）
	logTypeProgress = 0; // 挑战笔记类型进度
	logTimesProgress = 0; // 挑战笔记次数进度
	logTypeIdCompletion = []; // 挑战笔记已完成类型Id
	logTypeNameCompletion = []; // 挑战笔记已完成类型名称
	beginner = 0; // 新人优待（0 = 未选择，1 = 是，2 = 否）
	cityonly = 0; // 城内交接（0 = 未选择，1 = 是，2 = 否）
	beginnerAndCityonlyText = '' // 新人优待和城内交接文字

	productName = '未知商品名称'; // 商品名称
	productDescription = '未知商品描述'; // 商品描述
	price = 0; // 商品价格
	priceOfLevePart = 0; // 理符任务部分的商品价格
	priceOfJobPart = 0; // 职业任务部分的商品价格
	confirmAvailable = false; // 添加至购物袋按钮可用性
	confirming = false; // 是否正在添加至购物袋

	// Reset
	resetAll = () => {
		this.orderType = 'leve'; // 当前页面类型（leve = 理符独立，job = 职业独立，leve-and-job = 组合）
		this.orderMode = 'preset'; // 当前页面模式（preset = 预设，customization = 定制）

		this.jobStepNumber = 0; // “职业设定”所处的步骤顺序数字
		this.levelStepNumber = 0; // “等级设定”所处的步骤顺序数字
		this.jobQuestRequirementStepNumber = 0; // “所需职业任务设定”所处的步骤顺序数字
		this.jobQuestCompletionStepNumber = 0; // “已完成职业任务设定”所处的步骤顺序数字
		this.logStepNumber = 0; // “挑战笔记设定”所处的步骤顺序数字
		this.beginnerStepNumber = 0; // “新人优待设定”所处的步骤顺序数字
		this.cityonlyStepNumber = 0; // “城内交接设定”所处的步骤顺序数字

		this.jobIdSelected = 0; // 已选职业ID（0 = 未选择，1-8 = 已选择）
		this.jobNameSelected = '未选择职业'; // 已选职业名称
		this.levelCurrent = 1; // 当前等级
		this.expCurrent = 0; // 当前经验值
		this.expCurrentToNext = 300; // 当前等级升级所需经验值
		this.levelTarget = 90; // 目标等级
		this.expTarget = '-'; // 目标经验值
		this.expTargetToNext = '-'; // 目标等级升级所需经验值

		this.jobQuestAllRequired = true; // 是否需要所有的职业任务
		this.jobQuestRequirement = []; // 需要的职业任务清单
		this.jobQuestRequirementOrder = [];  // 需要的职业任务序号清单
		this.jobQuestList = []; // 当前职业的所有职业任务

		this.logIgnore = false; // 忽略挑战笔记设定（true = 忽略，false = 不忽略）
		this.logTypeProgress = 0; // 挑战笔记类型进度
		this.logTimesProgress = 0; // 挑战笔记次数进度
		this.logTypeIdCompletion = []; // 挑战笔记已完成类型Id
		this.logTypeNameCompletion = []; // 挑战笔记已完成类型名称
		this.beginner = 0; // 新人优待（0 = 未选择，1 = 是，2 = 否）
		this.cityonly = 0; // 城内交接（0 = 未选择，1 = 是，2 = 否）
		this.beginnerAndCityonlyText = '' // 新人优待和城内交接文字

		this.productName = '未知商品名称'; // 商品名称
		this.productDescription = '未知商品描述'; // 商品描述
		this.price = 0; // 商品价格
		this.priceOfLevePart = 0; // 理符任务部分的商品价格
		this.priceOfJobPart = 0; // 职业任务部分的商品价格
		this.confirmAvailable = false; // 添加至购物袋按钮可用性
		this.confirming = false; // 是否正在添加至购物袋
	}

	resetStepNumber = () => {
		this.jobStepNumber = 0; // “职业设定”所处的步骤顺序数字
		this.levelStepNumber = 0; // “等级设定”所处的步骤顺序数字
		this.jobQuestRequirementStepNumber = 0; // “所需职业任务设定”所处的步骤顺序数字
		this.jobQuestCompletionStepNumber = 0; // “已完成职业任务设定”所处的步骤顺序数字
		this.logStepNumber = 0; // “挑战笔记设定”所处的步骤顺序数字
		this.beginnerStepNumber = 0; // “新人优待设定”所处的步骤顺序数字
		this.cityonlyStepNumber = 0; // “城内交接设定”所处的步骤顺序数字
	}

	// Order
	updateOrderType = (type: string) => {
		this.orderType = type;
	}

	updateOrderMode = (mode: string) => {
		this.orderMode = mode;
	}

	// StepNumber
	updateStepNumber = () => {
		this.resetStepNumber();

		let i = 1;

		this.jobStepNumber = i;
		i++;

		if (this.orderType != 'job' && this.orderMode == 'customization') {
			this.levelStepNumber = i;
			i++;
		}

		if (this.orderType == 'job' && this.orderMode == 'customization' && this.jobIdSelected != 0) {
			this.jobQuestRequirementStepNumber = i;
			i++;
		}

		if (this.orderType == 'leve-and-job' && this.jobIdSelected != 0) {
			this.jobQuestCompletionStepNumber = i;
			i++;
		}

		if (this.orderType != 'job' && this.orderMode == 'customization') {
			this.logStepNumber = i;
			i++;
		}

		if (this.orderType != 'job') {
			if (this.levelCurrent < 80) {
				this.beginnerStepNumber = i;
				i++;
			}
		}

		if (this.orderType != 'job' && this.orderMode == 'customization') {
			if (this.levelCurrent < 50) {
				this.cityonlyStepNumber = i;
				i++;
			}
		}
	}

	// Job id and name
	updateJobIdAndNameSelected = (event: any) => {
		let jobName: string;
		// 如果直接传入职业ID则按ID处理
		if (typeof event == 'number') {
			this.jobIdSelected = event;
			switch (event) {
				case 1: jobName = '刻木匠'; break;
				case 2: jobName = '锻铁匠'; break;
				case 3: jobName = '铸甲匠'; break;
				case 4: jobName = '雕金匠'; break;
				case 5: jobName = '制革匠'; break;
				case 6: jobName = '裁衣匠'; break;
				case 7: jobName = '炼金术士'; break;
				case 8: jobName = '烹调师'; break;
				default: jobName = '未选择职业'; break;
			}
			this.jobNameSelected = jobName;
		} else {
			const parentNode = event.currentTarget.parentNode;
			let i = 1;
			for (; i < parentNode.childNodes.length; i++) {
				if (event.currentTarget == parentNode.childNodes[i - 1]) break;
			}
			switch (i) {
				case 1: jobName = '刻木匠'; break;
				case 2: jobName = '锻铁匠'; break;
				case 3: jobName = '铸甲匠'; break;
				case 4: jobName = '雕金匠'; break;
				case 5: jobName = '制革匠'; break;
				case 6: jobName = '裁衣匠'; break;
				case 7: jobName = '炼金术士'; break;
				case 8: jobName = '烹调师'; break;
				default: jobName = '未选择职业'; break;
			}
			this.jobIdSelected = i;
			this.jobNameSelected = jobName;
		}
		this.updateJobQuestList();
		this.updateJobQuestRequirementWhenJobChange();
		this.updateStepNumber();
		this.updateProductDescription();
		this.updateConfirmAvailable();
	}

	// Level and exp
	updateLevelCurrent = (event: any) => {
		if (typeof event == 'number') {
			// 预设方案走此判断路线
			this.levelCurrent = event;
		} else {
			// 定制方案走此判断路线
			const target = event.target;
			let value = Number(target.value.replace(/[^0-9]/g, '').replace(/^0+/g, ''));
			if (value >= this.levelTarget) {
				value = this.levelTarget - 1;
			}
			this.levelCurrent = value;
		}
		this.updateExpCurrentToNext();
		this.updateExpCurrent();
		this.updateStepNumber();
		this.updateProductDescription();
		this.updateLevePrice();
		this.updateConfirmAvailable();
	}

	levelCurrentLimiter = (event: any) => {
		const target = event.target;
		let value = Number(target.value.replace(/[^0-9]/g, '').replace(/^0+/g, ''));
		if (!value || value < 1) {
			value = 1;
		} else if (value >= 90) {
			value = 89;
		}
		this.levelCurrent = value;
		this.updateExpCurrentToNext();
		this.updateExpCurrent();
		this.updateStepNumber();
	}

	updateExpCurrent = (event?: any) => {
		let value;
		if (event == undefined) {
			value = this.expCurrent;
		} else {
			value = Number(event.target.value.replace(/[^0-9]/g, ''));
		}
		if (value == null) {
			value = 0;
		}
		if (value >= this.expCurrentToNext) {
			value = this.expCurrentToNext - 1;
		}
		this.expCurrent = value;
	}

	updateExpCurrentToNext = () => {
		for (let i in DatasetStore.ParamGrow) {
			if (DatasetStore.ParamGrow[i].level == this.levelCurrent) {
				this.expCurrentToNext = DatasetStore.ParamGrow[i].to_next_exp;
				break;
			}
		}
	}

	updateLevelTarget = (event: any) => {
		if (typeof event == 'number') {
			// 预设方案走此判断路线
			this.levelTarget = event;
		} else {
			// 定制方案走此判断路线
			const target = event.target;
			let value = Number(target.value.replace(/[^0-9]/g, '').replace(/^0+/g, ''));
			if (value <= this.levelCurrent) {
				value = this.levelCurrent + 1;
			}
			this.levelTarget = value;
		}
		this.updateExpTargetToNext();
		this.updateExpTarget();
		this.updateProductDescription();
		this.updateLevePrice();
		this.updateStepNumber();
		this.updateConfirmAvailable();
	}

	levelTargetLimiter = (event: any) => {
		const target = event.target;
		let value = Number(target.value.replace(/[^0-9]/g, '').replace(/^0+/g, ''));
		if (!value || value < 2) {
			value = 1
		} else if (value > 90) {
			value = 90
		}
		this.levelTarget = value;
		this.updateExpTargetToNext();
		this.updateExpTarget();
		this.updateStepNumber();
	}

	updateExpTarget = (event?: any) => {
		if (this.levelTarget == 90) {
			this.expTarget = '-';
			return;
		}
		let value;
		if (event == undefined) {
			value = this.expTarget;
		} else {
			value = Number(event.target.value.replace(/[^0-9]/g, ''));
		}
		if (typeof value != 'number') {
			value = 0
		}
		if (typeof this.expTargetToNext == 'number' && value >= this.expTargetToNext) {
			value = this.expTargetToNext - 1;
		}
		this.expTarget = value;
	}

	updateExpTargetToNext = () => {
		if (this.levelTarget == 90) {
			this.expTargetToNext = '-';
			return;
		}
		for (let i in DatasetStore.ParamGrow) {
			if (DatasetStore.ParamGrow[i].level == this.levelTarget) {
				this.expTargetToNext = DatasetStore.ParamGrow[i].to_next_exp;
				break;
			}
		}
	}

	// Job Quest
	updateJobQuestAllRequired = (boolean?: boolean) => {
		if (boolean != undefined) {
			this.jobQuestAllRequired = boolean;
		} else {
			this.jobQuestAllRequired = this.jobQuestAllRequired ? false : true;
		}
		this.updateConfirmAvailable();
	}

	updateJobQuestRequirement = (quest: object) => {
		const newQuest = deepCopy(quest);
		let requirement = deepCopy(this.jobQuestRequirement);
		if (requirement.length) {
			for (let i = 0; i < requirement.length; i++) {
				if (i != requirement.length - 1) {
					if (requirement[i].id == newQuest.id) {
						requirement.splice(i, 1);
						break;
					}
				} else {
					if (requirement[i].id == newQuest.id) {
						requirement.splice(i, 1);
						break;
					} else {
						requirement.push(newQuest);
						break;
					}
				}
			}
		} else {
			requirement.push(newQuest);
		}
		this.jobQuestRequirement = requirement;
		this.updateJobQuestRequirementOrder();
		this.updateConfirmAvailable();
	}

	updateJobQuestRequirementByRange = (startLevel: number, endLevel: number) => {
		// 定义默认起始与终止索引
		let startIndex = 0;
		let endIndex = jobQuestReference.length - 1;
		// 寻找起始索引
		for (let i = 0; i < jobQuestReference.length; i++) {
			if (jobQuestReference[i][0] == startLevel) {
				startIndex = i;
				break;
			}
		}
		// 寻找终止索引
		for (let i = 0; i < jobQuestReference.length; i++) {
			if (Number(jobQuestReference[i][0]) > endLevel) {
				endIndex = --i;
				break;
			}
		}
		// 开始创建任务清单
		let list: any = [];
		for (let i = startIndex; i <= endIndex; i++) {
			for (let j = 0; j < this.jobQuestList.length; j++) {
				if (jobQuestReference[i][0] == this.jobQuestList[j].level && jobQuestReference[i][1] == this.jobQuestList[j].itemRequired) {
					list.push(this.jobQuestList[j]);
					break;
				}
			}
		}
		this.jobQuestRequirement = list;
		this.updateJobQuestRequirementOrder();
		this.updateConfirmAvailable();
	}

	updateJobQuestRequirementOrder = () => {
		const requirement = deepCopy(this.jobQuestRequirement);
		let order = [];
		for (let i = 0; i < requirement.length; i++) {
			for (let j = 0; j < jobQuestReference.length; j++) {
				if (requirement[i].level == jobQuestReference[j][0] && requirement[i].itemRequired == jobQuestReference[j][1]) {
					order.push(j);
					break;
				}
			}
		}
		this.jobQuestRequirementOrder = order;
	}

	updateJobQuestRequirementWhenJobChange = () => {
		const order = deepCopy(this.jobQuestRequirementOrder);
		let requirement = [];
		for (let i = 0; i < order.length; i++) {
			for (let j = 0; j < this.jobQuestList.length; j++) {
				if (jobQuestReference[order[i]][0] == this.jobQuestList[j].level && jobQuestReference[order[i]][1] == this.jobQuestList[j].itemRequired) {
					requirement.push(deepCopy(this.jobQuestList[j]));
					break;
				}
			}
		}
		this.jobQuestRequirement = requirement;
	}

	updateJobQuestRequirementContinuousReverse = (quest: object, maxLevel: number) => {
		// 任务数量上限为17，最后一个任务索引为16
		const newQuest = deepCopy(quest);
		let existAlready = false;
		// 检查该任务是否已被在需求列表中
		for (let i = 0; i < this.jobQuestRequirement.length; i++) {
			if (newQuest.id == this.jobQuestRequirement[i].id) {
				existAlready = true;
				break;
			}
		}
		// 获取该任务在任务清单中的索引
		let i = 0;
		for (; i < this.jobQuestList.length; i++) {
			if (newQuest.id == this.jobQuestList[i].id) {
				break;
			}
		}
		// 获取设定内的最高等级的职业任务在任务清单中的索引（-1时则代表没有任何任务符合条件）
		let j = -1;
		while (j + 1 < this.jobQuestList.length) {
			if (this.jobQuestList[j + 1].level > maxLevel) {
				break;
			} else {
				j++;
			}
		}
		// 创建新的需求列表
		let requirement = [];
		if (!existAlready) {
			requirement.push(newQuest);
		}
		for (let k = i + 1; k <= j; k++) {
			requirement.push(deepCopy(this.jobQuestList[k]));
		}
		this.jobQuestRequirement = requirement;
		this.updateJobQuestRequirementOrder();
		this.updateConfirmAvailable();
	}

	updateJobQuestList = () => {
		let list: any = [];
		for (let i in jobQuestReference) {
			for (let j in DatasetStore.Quest) {
				if (DatasetStore.Quest[j].job_id == this.jobIdSelected && DatasetStore.Quest[j].quest_level == jobQuestReference[i][0] && ((DatasetStore.Quest[j].quest_item_id_1 == 0 && jobQuestReference[i][1] == false) || (DatasetStore.Quest[j].quest_item_id_1 != 0 && jobQuestReference[i][1] == true))) {
					const object = {
						id: DatasetStore.Quest[j].quest_id,
						title: DatasetStore.Quest[j].quest_title,
						level: DatasetStore.Quest[j].quest_level,
						jobId: DatasetStore.Quest[j].job_id,
						itemRequired: jobQuestReference[i][1],
						icon: DatasetStore.Quest[j].quest_icon_url
					}
					list.push(object);
					break;
				}
			}
		}
		this.jobQuestList = list;
	}

	// Challenge Log
	updateLogIgnore = (boolean?: boolean) => {
		if (boolean != undefined) {
			this.logIgnore = boolean;
		} else {
			this.logIgnore = this.logIgnore ? false : true;
		}
	}

	bindLogTypeProgress = (event: any) => {
		let value = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (value > 5) value = 5;
		this.logTypeProgress = value;
		this.updateLogTypeProgress();
	}

	updateLogTypeProgress = () => {
		if (this.logTypeProgress < this.logTypeIdCompletion.length) {
			this.logTypeProgress = this.logTypeIdCompletion.length;
		}
	}

	bindLogTimesProgress = (event: any) => {
		let value = Number(event.target.value.replace(/[^0-9]/g, ''));
		if (value > 20) value = 20;
		this.logTimesProgress = value;
		this.updateLogTimesProgress();
	}

	updateLogTimesProgress = () => {
		if (this.logTimesProgress < this.logTypeIdCompletion.length) {
			this.logTimesProgress = this.logTypeIdCompletion.length;
		}
	}

	updataLogCompletion = (event: any) => {
		const parentNode = event.currentTarget.parentNode;
		let i = 0;
		for (; i < parentNode.childNodes.length; i++) {
			if (event.currentTarget == parentNode.childNodes[i]) break;
		}
		let idCompletion = deepCopy(this.logTypeIdCompletion);
		let nameCompletion = deepCopy(this.logTypeNameCompletion);
		if (!arrayValueCheck(idCompletion, leveQuestTypeReference[i][0])) {
			nameCompletion.push(leveQuestTypeReference[i][1]);
			idCompletion.push(leveQuestTypeReference[i][0]);
		} else {
			// 此处必须先处理名称，否则ID会被删除，导致数据处理错误
			nameCompletion.splice(idCompletion.indexOf(leveQuestTypeReference[i][0]), 1);
			idCompletion.splice(idCompletion.indexOf(leveQuestTypeReference[i][0]), 1);
		}
		this.logTypeIdCompletion = idCompletion;
		this.logTypeNameCompletion = nameCompletion;
		this.updateLogTypeProgress();
		this.updateLogTimesProgress();
	}

	// Beginner
	updateBeginner = (event: any) => {
		const parentNode = event.currentTarget.parentNode;
		let i = 1;
		for (; i < parentNode.childNodes.length; i++) {
			if (event.currentTarget == parentNode.childNodes[i - 1]) break;
		}
		this.beginner = i;
		this.updateBeginnerAndCityonly();
		this.updateProductDescription();
		this.updateConfirmAvailable();
	}

	// City Only
	updateCityonly = (event: any) => {
		if (typeof event == 'number') {
			this.cityonly = event;
		} else {
			const parentNode = event.currentTarget.parentNode;
			let i = 1;
			for (; i < parentNode.childNodes.length; i++) {
				if (event.currentTarget == parentNode.childNodes[i - 1]) break;
			}
			this.cityonly = i;
		}
		this.updateBeginnerAndCityonly();
		this.updateProductDescription();
		this.updateConfirmAvailable();
	}

	updateBeginnerAndCityonly = () => {
		let array = [];
		let text = '';
		if (this.beginner == 1) array.push('新人优待');
		if (this.cityonly == 1) array.push('城内交接');
		if (array.length > 0) {
			for (let i in array) {
				text += `${array[i]}`;
				if (Number(i) + 1 != array.length) text += '、';
			}
			text = `（${text}）`;
		}
		this.beginnerAndCityonlyText = text;
	}

	// Product Information
	updateProductName = (name: string) => {
		this.productName = name;
	}

	updateProductDescription = () => {
		if (this.orderType != 'job') {
			this.productDescription = `${this.jobNameSelected} ${this.levelCurrent}→${this.levelTarget}级${this.beginnerAndCityonlyText}`;
		} else {
			this.productDescription = `${this.jobNameSelected}`;
		}
	}

	// Price
	updateLevePrice = () => {
		// 创建价格储存器
		let price = 0;
		// 获取起始等级，然后开始每级计算价格
		for (let i = this.levelCurrent; i < this.levelTarget; i++) {
			for (let j in DatasetStore.Price) {
				// 判断职业ID、等级、任务类型是否匹配
				if ((((this.jobIdSelected >= 1 && this.jobIdSelected <= 6) && (DatasetStore.Price[j].job_id == 1)) || ((this.jobIdSelected == 7 || this.jobIdSelected == 8) && (this.jobIdSelected == DatasetStore.Price[j].job_id))) && i == DatasetStore.Price[j].level && DatasetStore.Price[j].type == 'leve') {
					// 如果持有新人优待状态，则以优待价格计算，否则以正常价格计算
					if (this.beginner == 1) {
						price += DatasetStore.Price[j].price_with_effect;
					} else {
						price += DatasetStore.Price[j].price_no_effect;
					}
					break;
				}
			}
		}
		// 价格计算完毕，将价格传入价格变量中
		this.price = Math.ceil(price / 10000) * 10000;
	}

	updateJobPrice = () => {
		// 创建价格储存器
		let price = 0;
		// 如果选择了“全选”
		if (this.jobQuestAllRequired) {
			for (let i = 0; i < this.jobQuestList.length; i++) {
				if (this.jobQuestList[i].itemRequired) {
					for (let j = 0; j < DatasetStore.Price.length; j++) {
						if (DatasetStore.Price[j].type == 'job' && this.jobQuestList[i].level == DatasetStore.Price[j].level && ((this.jobQuestList[i].jobId < 7 && DatasetStore.Price[j].job_id == 1) || (this.jobQuestList[i].jobId >= 7 && this.jobQuestList[i].jobId == DatasetStore.Price[j].job_id))) {
							price += DatasetStore.Price[j].price_no_effect;
							break;
						}
					}
				} else {
					continue;
				}
			}
			// 如果没有选择“全选”
		} else {
			for (let i = 0; i < this.jobQuestRequirement.length; i++) {
				if (this.jobQuestRequirement[i].itemRequired) {
					for (let j = 0; j < DatasetStore.Price.length; j++) {
						if (DatasetStore.Price[j].type == 'job' && this.jobQuestRequirement[i].level == DatasetStore.Price[j].level && ((this.jobQuestRequirement[i].jobId < 7 && DatasetStore.Price[j].job_id == 1) || (this.jobQuestRequirement[i].jobId >= 7 && this.jobQuestRequirement[i].jobId == DatasetStore.Price[j].job_id))) {
							price += DatasetStore.Price[j].price_no_effect;
							break;
						}
					}
				} else {
					continue;
				}
			}
		}
		// 价格计算完毕，将价格传入价格变量中
		this.price = Math.ceil(price / 10000) * 10000;
	}

	updateLeveAndJobPrice = () => {
		// 创建价格储存器
		let price = 0;
		// 获取起始等级，然后开始每级计算价格
		for (let i = this.levelCurrent; i < this.levelTarget; i++) {
			for (let j in DatasetStore.Price) {
				// 判断职业ID、等级、任务类型是否匹配
				if ((((this.jobIdSelected >= 1 && this.jobIdSelected <= 6) && (DatasetStore.Price[j].job_id == 1)) || ((this.jobIdSelected == 7 || this.jobIdSelected == 8) && (this.jobIdSelected == DatasetStore.Price[j].job_id))) && i == DatasetStore.Price[j].level && DatasetStore.Price[j].type == 'leve') {
					// 如果持有新人优待状态，则以优待价格计算，否则以正常价格计算
					if (this.beginner == 1) {
						price += DatasetStore.Price[j].price_with_effect;
					} else {
						price += DatasetStore.Price[j].price_no_effect;
					}
					break;
				}
			}
		}
		// 储存理符任务部分的商品价格
		this.priceOfLevePart = price;
		// 如果选择了“全选”
		if (this.jobQuestAllRequired) {
			for (let i = 0; i < this.jobQuestList.length; i++) {
				if (this.jobQuestList[i].level < this.levelTarget) {
					if (this.jobQuestList[i].itemRequired) {
						for (let j = 0; j < DatasetStore.Price.length; j++) {
							if (DatasetStore.Price[j].type == 'job' && this.jobQuestList[i].level == DatasetStore.Price[j].level && ((this.jobQuestList[i].jobId < 7 && DatasetStore.Price[j].job_id == 1) || (this.jobQuestList[i].jobId >= 7 && this.jobQuestList[i].jobId == DatasetStore.Price[j].job_id))) {
								price += DatasetStore.Price[j].price_no_effect;
								break;
							}
						}
					}
				}
			}
			// 如果没有选择“全选”
		} else {
			for (let i = 0; i < this.jobQuestRequirement.length; i++) {
				if (this.jobQuestRequirement[i].level < this.levelTarget) {
					if (this.jobQuestRequirement[i].itemRequired) {
						for (let j = 0; j < DatasetStore.Price.length; j++) {
							if (DatasetStore.Price[j].type == 'job' && this.jobQuestRequirement[i].level == DatasetStore.Price[j].level && ((this.jobQuestRequirement[i].jobId < 7 && DatasetStore.Price[j].job_id == 1) || (this.jobQuestRequirement[i].jobId >= 7 && this.jobQuestRequirement[i].jobId == DatasetStore.Price[j].job_id))) {
								price += DatasetStore.Price[j].price_no_effect;
								break;
							}
						}
					}
				}
			}
		}
		this.priceOfJobPart = price - this.priceOfLevePart;
		// 价格计算完毕，将价格传入价格变量中
		this.price = Math.ceil(price / 10000) * 10000;
	}

	updateConfirmAvailable = (boolean?: boolean) => {
		if (boolean != undefined) {
			this.confirmAvailable = boolean;
		} else {
			if (this.orderType == 'leve') {
				this.updateLevePrice();
				if (this.jobIdSelected != 0
					&& (this.levelCurrent >= 80 || this.beginner != 0)
					&& (this.levelCurrent >= 50 || this.cityonly != 0)) {
					this.confirmAvailable = true;
				} else {
					this.confirmAvailable = false;
				}
			} else if (this.orderType == 'job') {
				this.updateJobPrice();
				if (this.jobIdSelected != 0 && this.price != 0 && (this.jobQuestAllRequired || (!this.jobQuestAllRequired && this.jobQuestRequirement.length > 0))) {
					this.confirmAvailable = true;
				} else {
					this.confirmAvailable = false;
				}
			} else {
				this.updateLeveAndJobPrice();
				if (this.jobIdSelected != 0 && this.priceOfJobPart != 0
					&& (this.levelCurrent >= 80 || this.beginner != 0)
					&& (this.levelCurrent >= 50 || this.cityonly != 0)
					&& (this.jobQuestAllRequired || (!this.jobQuestAllRequired && this.jobQuestRequirement.length > 0))) {
					this.confirmAvailable = true;
				} else {
					this.confirmAvailable = false;
				}
			}
		}
	}

	updateConfirming = (boolean: boolean) => {
		this.confirming = boolean;
	}

	addOrderIntoShoppingBag = () => {
		let object = {
			orderType: this.orderType,
			jobId: this.jobIdSelected,
			price: this.price,
			productName: this.productName,
			productDescription: this.productDescription
		};
		if (this.orderType != 'job') {
			Object.assign(object, {
				// leve 和 leve-and-job 订单特有参数
				levelCurrent: this.levelCurrent,
				expCurrent: this.expCurrent,
				levelTarget: this.levelTarget,
				expTarget: typeof this.expTarget == 'number' ? this.expTarget : 0,
				logIgnore: this.logIgnore,
				logTypeProgress: this.logTypeProgress,
				logTimesProgress: this.logTimesProgress,
				logTypeIdCompletion: this.logTypeIdCompletion,
				beginner: this.beginner,
				cityonly: this.cityonly
			});
		}
		if (this.orderType != 'leve') {
			Object.assign(object, {
				// job 和 leve-and-job 订单特有参数
				jobQuestAllRequired: this.jobQuestAllRequired,
				jobQuestRequirement: this.jobQuestRequirement
			});
		}
		const source = new Date();
		const year = source.getFullYear();
		let month: number | string = source.getMonth() + 1;
		let date: number | string = source.getDate();
		let hour: number | string = source.getHours();
		let minute: number | string = source.getMinutes();
		let second: number | string = source.getSeconds();
		let milisecond: number | string = source.getMilliseconds();
		if (month < 10) month = `0${month}`;
		if (date < 10) date = `0${date}`;
		if (hour < 10) hour = `0${hour}`;
		if (minute < 10) minute = `0${minute}`;
		if (second < 10) second = `0${second}`;
		if (milisecond < 10) {
			milisecond = `00${milisecond}`;
		} else if (milisecond < 100) {
			milisecond = `0${milisecond}`;
		}
		Object.assign(object, { orderId: `${year}${month}${date}${hour}${minute}${second}${milisecond}` });
		if (localStorage.length == 0) {
			let array = [];
			array.push(object);
			localStorage.setItem('shopping-bag', JSON.stringify(array));
		} else {
			const shoppingBag: any = localStorage.getItem('shopping-bag');
			let newShoppingBag = JSON.parse(shoppingBag);
			newShoppingBag.push(object);
			localStorage.setItem('shopping-bag', JSON.stringify(newShoppingBag));
		}
		ShoppingBagStore.updateProductList();
	}
}

export default new Customization();