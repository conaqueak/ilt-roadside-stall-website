import { saveAs } from 'file-saver';

import variable from '../../variable.json';

import DatasetStore from '../store/Dataset';

import deepCopy from '../utils/deepCopy';

const jobQuestReference = variable.JOB_QUEST_REFERENCE;
const jobReference = variable.JOB_REFERENCE;

function getLevelByTotalExp(totalExp: number) {
	for (let i in DatasetStore.ParamGrow) {
		if (totalExp >= DatasetStore.ParamGrow[i].total_exp && totalExp < DatasetStore.ParamGrow[i].total_exp + DatasetStore.ParamGrow[i].to_next_exp) {
			return DatasetStore.ParamGrow[i].level;
		}
	}
}

function getTotalExpByLevel(level: number) {
	for (let i in DatasetStore.ParamGrow) {
		if (level == DatasetStore.ParamGrow[i].level) {
			return DatasetStore.ParamGrow[i].total_exp;
		}
	}
}

function getExpByTotalExp(totalExp: number) {
	return totalExp - getTotalExpByLevel(getLevelByTotalExp(totalExp));
}

function getToNextExpByTotalExp(totalExp: number) {
	for (let i in DatasetStore.ParamGrow) {
		if (getLevelByTotalExp(totalExp) == DatasetStore.ParamGrow[i].level) {
			return DatasetStore.ParamGrow[i].to_next_exp;
		}
	}
}

function getLogRewardByTotalExp(totalExp: number) {
	for (let i in DatasetStore.ParamGrow) {
		if (getLevelByTotalExp(totalExp) == DatasetStore.ParamGrow[i].level) {
			return DatasetStore.ParamGrow[i].log_reward;
		}
	}
}

function getRecommendedLeve(jobId: number, totalExpCurrent: number, totalExpTarget: number, beginnerModifier: number, cityOnly: boolean) {
	const level = getLevelByTotalExp(totalExpCurrent);

	// 创建一个DatasetStore.Leve的副本用于临时添加信息
	let leveDataset: any = deepCopy(DatasetStore.Leve);

	// 创建一个容器存放候选理符任务
	let leveObject: any = undefined;

	// 向DatasetStore.Leve的副本leveDataset添加实际可重复交纳次数的信息
	for (let i in leveDataset) {
		// 变量levelAfterCrossBorder存放完成当前理符任务的全部次数后是否会达到80级
		const levelAfterCrossBorder: boolean = getLevelByTotalExp(totalExpCurrent + leveDataset[i].leve_exp_reward * (1 + leveDataset[i].leve_repeat_maximum) * 2 * (level < 80 ? beginnerModifier : 1)) >= 80;
		// 计算有效重复交纳次数
		if (leveDataset[i].leve_level < 80 && levelAfterCrossBorder) {
			for (let j = 0; j < leveDataset[i].leve_repeat_maximum + 1; j++) {
				if (getLevelByTotalExp(totalExpCurrent + leveDataset[i].leve_exp_reward * (1 + j) * 2 * (level < 80 ? beginnerModifier : 1)) >= 80) {
					leveDataset[i].repeatValid = j;
					break;
				}
			}
		} else {
			leveDataset[i].repeatValid = leveDataset[i].leve_repeat_maximum;
		}

		// 变量levelAfterReachTarget存放完成当前理符任务的全部实际可重复次数后是否会达到目标等级
		const levelAfterReachTarget: boolean = totalExpCurrent + leveDataset[i].leve_exp_reward * (1 + leveDataset[i].repeatValid) * 2 * (level < 80 ? beginnerModifier : 1) >= totalExpTarget;
		// 计算实际需要的有效重复交纳次数
		if (levelAfterReachTarget) {
			for (let j = 0; j < leveDataset[i].repeatValid + 1; j++) {
				if (totalExpCurrent + leveDataset[i].leve_exp_reward * (1 + j) * 2 * (level < 80 ? beginnerModifier : 1) >= totalExpTarget) {
					leveDataset[i].isFinal = true;
					leveDataset[i].repeatTimes = j;
					break;
				}
			}
		} else {
			leveDataset[i].isFinal = false;
			leveDataset[i].repeatTimes = leveDataset[i].repeatValid;
		}
	}

	// 搜索当前最佳理符任务
	for (let i in leveDataset) {
		// 当前理符任务不属于当前职业
		if (jobId != leveDataset[i].job_id) continue;
		// 当前理符任务不在城内（城内交接选项启用的情况下）
		if (cityOnly && (!leveDataset[i].leve_issuer_in_city || !leveDataset[i].leve_receiver_in_city)) continue;
		// 当前理符任务等级太高
		if (level < leveDataset[i].leve_level) continue;
		// 当前理符任务发生经验限制
		if (level >= 80 && leveDataset[i].leve_level < 80) continue;
		// 首个理符任务候选不需要进行以下条件的筛选
		if (leveObject != undefined) {
			// 情况1：候选理符任务和当前理符任务都不是最终理符任务
			if (!leveObject.isFinal && !leveDataset[i].isFinal) {
				// 当前理符任务经验奖励太低
				if (leveObject.leve_exp_reward * (1 + leveObject.repeatValid) >= leveDataset[i].leve_exp_reward * (1 + leveDataset[i].repeatValid)) continue;
				// 情况2：候选理符任务和当前理符任务都可以是最终理符任务
			} else if (leveObject.isFinal && leveDataset[i].isFinal) {
				// 当前理符任务实际需要重复交纳次数太多
				if (leveObject.repeatTimes < leveDataset[i].repeatTimes) {
					continue;
					// 当前理符任务实际需要重复交纳次数与候选理符任务相等
				} else if (leveObject.repeatTimes == leveDataset[i].repeatTimes) {
					// 当前理符任务实际可获得经验太少
					if (leveObject.leve_exp_reward * (1 + leveObject.repeatTimes) >= leveDataset[i].leve_exp_reward * (1 + leveDataset[i].repeatTimes)) continue;
				}
				// 情况3：只有候选理符任务可以是最终理符任务
			} else if (leveObject.isFinal && !leveDataset[i].isFinal) {
				continue;
			}
			// 此处无需判断!leveObject.isFinal && leveDataset[i].isFinal情况，因为在该情况下，leveDataset[i]必定比leveObject更优解，直接通过筛选
		}

		// 通过所有条件筛选，将当前理符任务作为候选
		leveObject = deepCopy(leveDataset[i]);
	}

	return leveObject;
}

function getJobQuestList(jobId: number, jobQuestAllRequired: boolean, jobQuestRequirement: Array<any>) {
	let questList: Array<any> = [];

	// 深拷贝一份jobQuestRequirement，以免误改源数据
	jobQuestRequirement = deepCopy(jobQuestRequirement);

	// 从DatasetStore中深拷贝一份Quest对象，以免误改源数据
	const questDataset = deepCopy(DatasetStore.Quest);

	// 判断是否启用了全任务需求
	if (jobQuestAllRequired) {
		// 遍历参照中的每一个任务
		for (let i in jobQuestReference) {
			// 从数据集中找到对应的任务
			for (let j in questDataset) {
				if (
					jobQuestReference[i][0] == questDataset[j].quest_level &&
					((jobQuestReference[i][1] && questDataset[j].quest_item_id_1 != 0) ||
						(!jobQuestReference[i][1] && questDataset[j].quest_item_id_1 == 0)) &&
					jobId == questDataset[j].job_id
				) {
					// 找到任务后将任务对象从数据集中取出然后放进任务清单
					questList.push(questDataset[j]);
					break;
				}
			}
		}
	} else {
		// 遍历参照中的每一个任务
		for (let i in jobQuestReference) {
			// 寻找是否有需求清单中的任务
			for (let j in jobQuestRequirement) {
				// 如果有，则开始处理当前任务
				if (jobQuestReference[i][0] == jobQuestRequirement[j][0] && jobQuestReference[i][1] == jobQuestRequirement[j][1]) {
					// 从数据集中找到对应的任务
					for (let k in questDataset) {
						if (
							jobQuestReference[i][0] == questDataset[k].quest_level &&
							((jobQuestReference[i][1] && questDataset[k].quest_item_id_1 != 0) ||
								(!jobQuestReference[i][1] && questDataset[k].quest_item_id_1 == 0)) &&
							jobId == questDataset[k].job_id
						) {
							// 找到任务后将任务对象从数据集中取出然后放进任务清单
							questList.push(questDataset[k]);
							break;
						}
					}
					break;
				}
			}
		}
	}

	return questList;
}

export function getQuestList(paramObject: any) {
	// 准备一个空数组存放任务清单
	let questList: Array<any> = [];

	// 从参数对象中解构函数参数
	let { mode, jobId } = paramObject;

	let totalExpCurrent;
	let totalExpTarget;

	let totalGilReward = 0;
	let totalExpReward;
	let totalAllowanceCost;

	let globalLogIgnore;
	let globalLogTimesProgress;
	let globalLogTypeProgress;
	let globalLogTypeIdCompletion;

	// 判断当前计算模式
	if (mode == 'job') {
		// 计算模式为仅职业任务
		questList = getJobQuestList(jobId, paramObject.jobQuestAllRequired, paramObject.jobQuestRequirement);
		for (let i in questList) {
			totalGilReward += questList[i].quest_gil_reward;
		}
	} else {
		// 计算模式为仅理符任务或理符/职业任务组合
		// 从参数对象中解构函数参数
		let { levelCurrent,
			expCurrent,
			levelTarget,
			expTarget,
			logIgnore,
			logTimesProgress,
			logTypeProgress,
			logTypeIdCompletion,
			beginner,
			cityOnly
		} = paramObject;
		// 准备若干个空变量储存理符/职业任务组合情况下需要使用到的参数
		let jobQuestAllRequired: boolean;
		let jobQuestRequirement: Array<any>;
		let jobQuestList: any;
		// 处理理符/职业任务组合独有参数
		if (mode == 'leve-and-job') {
			jobQuestAllRequired = paramObject.jobQuestAllRequired;
			jobQuestRequirement = paramObject.jobQuestRequirement;
			jobQuestList = getJobQuestList(jobId, paramObject.jobQuestAllRequired, paramObject.jobQuestRequirement);
		}

		totalExpCurrent = getTotalExpByLevel(levelCurrent) + expCurrent;
		totalExpTarget = getTotalExpByLevel(levelTarget) + expTarget;

		totalExpReward = 0;
		totalAllowanceCost = 0;

		const beginnerModifier = beginner ? 2 : 1;

		while (totalExpCurrent < totalExpTarget) {
			if (mode == 'leve-and-job' && jobQuestList.length > 0) {
				if (levelCurrent >= jobQuestList[0].quest_level) {
					totalGilReward += jobQuestList[0].quest_gil_reward;
					totalExpReward += jobQuestList[0].quest_exp_reward * (levelCurrent < 80 ? beginnerModifier : 1);
					jobQuestList[0].totalExpAfter = totalExpCurrent + jobQuestList[0].quest_exp_reward * (levelCurrent < 80 ? beginnerModifier : 1);
					jobQuestList[0].totalExpAfterText = `${getLevelByTotalExp(jobQuestList[0].totalExpAfter)}级 ( ${getExpByTotalExp(jobQuestList[0].totalExpAfter).toLocaleString()} / ${getToNextExpByTotalExp(jobQuestList[0].totalExpAfter).toLocaleString()} )`;
					questList.push(jobQuestList[0]);
					totalExpCurrent += jobQuestList[0].quest_exp_reward * (levelCurrent < 80 ? beginnerModifier : 1);
					levelCurrent = getLevelByTotalExp(totalExpCurrent);
					expCurrent = getExpByTotalExp(totalExpCurrent);
					jobQuestList.splice(0, 1);
					continue;
				}
			}
			let leveObject = getRecommendedLeve(jobId, totalExpCurrent, totalExpTarget, beginnerModifier, cityOnly);
			// 计算交完当前理符任务之后的当前总经验值
			// 并将多个连续出现的相同理符任务整合为一个
			if (questList.length != 0 && questList[questList.length - 1].leve_id == leveObject.leve_id) {
				questList[questList.length - 1].totalExpAfter += leveObject.leve_exp_reward * (1 + leveObject.repeatTimes) * 2 * (levelCurrent < 80 ? beginnerModifier : 1);
				questList[questList.length - 1].totalExpAfterText = `${getLevelByTotalExp(questList[questList.length - 1].totalExpAfter)}级 ( ${getExpByTotalExp(questList[questList.length - 1].totalExpAfter).toLocaleString()} / ${getToNextExpByTotalExp(questList[questList.length - 1].totalExpAfter).toLocaleString()} )`;
				questList[questList.length - 1].repeatTimes += leveObject.repeatTimes + 1;
				questList[questList.length - 1].totalAllowanceCost++;
			} else {
				leveObject.itemQuality = 'hq';
				leveObject.totalExpAfter = totalExpCurrent + leveObject.leve_exp_reward * (1 + leveObject.repeatTimes) * 2 * (levelCurrent < 80 ? beginnerModifier : 1);
				leveObject.totalExpAfterText = `${getLevelByTotalExp(leveObject.totalExpAfter)}级 ( ${getExpByTotalExp(leveObject.totalExpAfter).toLocaleString()} / ${getToNextExpByTotalExp(leveObject.totalExpAfter).toLocaleString()} )`;
				leveObject.totalAllowanceCost = 1;
				questList.push(leveObject);
			}
			// 更新当前数据
			totalGilReward += leveObject.leve_gil_reward * (1 + leveObject.repeatTimes) * 2;
			totalExpReward += leveObject.leve_exp_reward * (1 + leveObject.repeatTimes) * 2 * (levelCurrent < 80 ? beginnerModifier : 1);
			totalExpCurrent += leveObject.leve_exp_reward * (1 + leveObject.repeatTimes) * 2 * (levelCurrent < 80 ? beginnerModifier : 1);
			levelCurrent = getLevelByTotalExp(totalExpCurrent);
			expCurrent = getExpByTotalExp(totalExpCurrent);
			totalAllowanceCost++;
			// 更新完当前数据后，接下来是处理挑战笔记，仅在不忽略的情况下进行
			if (!logIgnore) {
				// 挑战笔记理符任务已完成种类
				if (!logTypeIdCompletion.includes(leveObject.leve_type)) {
					logTypeIdCompletion.push(leveObject.leve_type);
					logTypeProgress++;
					if (logTypeProgress == 5) {
						totalGilReward += 1000;
						totalExpReward += getLogRewardByTotalExp(totalExpCurrent) * (levelCurrent < 80 ? beginnerModifier : 1);
						questList[questList.length - 1].totalExpAfter += getLogRewardByTotalExp(totalExpCurrent) * (levelCurrent < 80 ? beginnerModifier : 1);
						questList[questList.length - 1].totalExpAfterText = `${getLevelByTotalExp(questList[questList.length - 1].totalExpAfter)}级 ( ${getExpByTotalExp(questList[questList.length - 1].totalExpAfter).toLocaleString()} / ${getToNextExpByTotalExp(questList[questList.length - 1].totalExpAfter).toLocaleString()} )`;
						totalExpCurrent += getLogRewardByTotalExp(totalExpCurrent) * (levelCurrent < 80 ? beginnerModifier : 1);
						levelCurrent = getLevelByTotalExp(totalExpCurrent);
						expCurrent = getExpByTotalExp(totalExpCurrent);
					}
				}
				// 挑战笔记理符任务已完成次数
				logTimesProgress++;
				if (logTimesProgress == 20) {
					totalExpReward += getLogRewardByTotalExp(totalExpCurrent) * (levelCurrent < 80 ? beginnerModifier : 1);
					questList[questList.length - 1].totalExpAfter += getLogRewardByTotalExp(totalExpCurrent) * (levelCurrent < 80 ? beginnerModifier : 1);
					questList[questList.length - 1].totalExpAfterText = `${getLevelByTotalExp(questList[questList.length - 1].totalExpAfter)}级 ( ${getExpByTotalExp(questList[questList.length - 1].totalExpAfter).toLocaleString()} / ${getToNextExpByTotalExp(questList[questList.length - 1].totalExpAfter).toLocaleString()} )`;
					totalExpCurrent += getLogRewardByTotalExp(totalExpCurrent) * (levelCurrent < 80 ? beginnerModifier : 1);
					levelCurrent = getLevelByTotalExp(totalExpCurrent);
					expCurrent = getExpByTotalExp(totalExpCurrent);
				}
			}
		}

		globalLogIgnore = logIgnore;
		globalLogTypeProgress = logTypeProgress;
		globalLogTimesProgress = logTimesProgress;
		globalLogTypeIdCompletion = logTypeIdCompletion;
	}

	let object = {
		questList: questList,
		totalGilReward: totalGilReward
	}

	if (mode != 'job') {
		Object.assign(object, {
			totalAllowanceCost: totalAllowanceCost,
			totalExpReward: totalExpReward,
			totalExpOverflow: totalExpCurrent - totalExpTarget,
			logTypeProgress: globalLogTypeProgress > 5 ? 5 : globalLogTypeProgress,
			logTimesProgress: globalLogTimesProgress > 20 ? 20 : globalLogTimesProgress,
			logTypeIdCompletion: globalLogTypeIdCompletion
		});
	}

	// console.log(object);
	return object;
}

// 获取单样物品占用空间
function getStorageSpaceByItem(id: number, amount: number): any {
	for (let i in DatasetStore.Item) {
		if (id == DatasetStore.Item[i].item_id) {
			return Math.ceil(amount / DatasetStore.Item[i].item_stack_size);
		}
	}
}

// 获取任务清单的总占用空间
export function getStorageSpaceByQuestList(questList: Array<any>) {
	let storageSpace = 0;
	const itemList = getItemListByQuestList(questList);

	for (let i in itemList) {
		storageSpace += getStorageSpaceByItem(itemList[i].id, itemList[i].amount);
	}

	return storageSpace;
}

// 从任务清单获取物品清单
function getItemListByQuestList(questList: Array<any>) {
	let itemList: Array<any> = [];

	for (let i in questList) {
		if ('leve_item_id' in questList[i]) {
			const itemObject = new Object({
				id: questList[i].leve_item_id,
				amount: questList[i].leve_item_amount * (1 + questList[i].repeatTimes),
				displayAmount: questList[i].leve_item_amount * (1 + questList[i].repeatTimes),
				quality: 'hq'
			});
			itemList = insertItemObjectIntoItemList(itemObject, itemList);
		} else {
			for (let j = 1; j <= 4; j++) {
				if (questList[i][`quest_item_id_${j}`] == 0) break;
				const itemObject = new Object({
					id: questList[i][`quest_item_id_${j}`],
					amount: questList[i][`quest_item_amount_${j}`],
					displayAmount: questList[i][`quest_item_amount_${j}`],
					quality: questList[i][`quest_item_hq_${j}`] ? 'hq' : 'nq'
				});
				itemList = insertItemObjectIntoItemList(itemObject, itemList);
			}
		}
	}

	return itemList;
}

// 将物品对象插入至物品清单
function insertItemObjectIntoItemList(itemObject: any, itemList: any) {
	let itemObjectCopy = deepCopy(itemObject);
	let itemListCopy = deepCopy(itemList);

	if (itemListCopy.length == 0) {
		itemListCopy.push(itemObjectCopy);
	} else {
		for (let i in itemListCopy) {
			if (itemListCopy[i].id == itemObjectCopy.id && itemListCopy[i].quality == itemObjectCopy.quality) {
				itemListCopy[i].amount += itemObjectCopy.amount;
				itemListCopy[i].displayAmount = itemListCopy[i].amount;
				break;
			} else if (Number(i) == itemListCopy.length - 1) {
				itemListCopy.push(itemObjectCopy);
			}
		}
	}

	return itemListCopy;
}

// 将任务清导出为Lisbeth文件
export function exportQuestListAsLisbeth(questList: Array<any>, jobId: number, note: string) {
	let itemList: Array<any> = getItemListByQuestList(questList);

	let result: Array<any> = [];
	let jobNameChinese: any, jobNameEnglish;
	for (let i in jobReference) {
		if (jobReference[i][0] == jobId) {
			jobNameChinese = jobReference[i][1];
			jobNameEnglish = jobReference[i][2];
			break;
		}
	}
	for (let i = 0; i < itemList.length; i++) {
		const object = {
			Id: i + 1,
			Item: itemList[i].id,
			Amount: itemList[i].amount,
			Enabled: true,
			Type: jobNameEnglish,
			QuickSynth: itemList[i].quality == 'hq' ? false : true
		}
		result.push(JSON.stringify(object));
	}

	const blob = new Blob([`[${result.join(',')}]`], { type: "text/plain;charset=utf-8" });
	saveAs(blob, `[凍檸茶路邊攤] Lisbeth订单：${jobNameChinese}（${note}）.json`);
}