import { makeAutoObservable } from "mobx";

class Main {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	loaderLoading = true;
	loaderTitle = '欢迎光临';
	loaderDescription = '正在加载，稍等片刻';

	updateLoaderLoading = (boolean: boolean, title?: string, description?: string) => {
		const element = document.getElementById('full-screen-loader');
		if (title != undefined && description != undefined) {
			this.updateLoaderTitle(title);
			this.updateLoaderDescription(description);
		}
		if (boolean != this.loaderLoading) {
			this.loaderLoading = boolean;
			setTimeout(() => {
				if (boolean) {
					element?.classList.add('loading');
				} else {
					element?.classList.remove('loading');
				}
			}, boolean ? 0 : 1500);
		}
	}
	updateLoaderTitle = (value: any) => {
		this.loaderTitle = value;
	}
	updateLoaderDescription = (value: any) => {
		this.loaderDescription = value;
	}
}

export default new Main();