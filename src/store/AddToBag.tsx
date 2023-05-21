import { makeAutoObservable } from "mobx";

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
}

export default new Customization();