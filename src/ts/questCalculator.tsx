import DatasetStore from '../store/Dataset';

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