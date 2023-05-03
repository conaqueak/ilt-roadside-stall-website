import { makeAutoObservable } from "mobx";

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
}

export default new Calculator();