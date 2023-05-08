import DatasetStore from '../store/Dataset';

import deepCopy from '../utils/deepCopy';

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