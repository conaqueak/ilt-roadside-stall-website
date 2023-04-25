import { makeAutoObservable } from "mobx";
import axios from "axios";
import config from "../../config.json";

class Dataset {
	constructor() {
		makeAutoObservable(this,
			{
				Job: false,
				ParamGrow: false,
				Price: false,
				Quest: false,
				QuestRequirement: false,
				Item: false,
				ItemUICategory: false,
				GilShopInfo: false,
				Recipe: false,
				Leve: false,
				CraftLeve: false,
				LeveIssuer: false,
				Level: false,
				ENpcResident: false,
				TerritoryType: false,
				PlaceName: false
			}, { autoBind: true });
	}

	datasetPublicPath = '/dataset';
	cityZoneIdList = [500, 504, 506, 512, 513, 516, 3744];

	Job: any;
	ParamGrow: any;
	Price: any;
	Quest: any;
	QuestRequirement: any;
	Item: any;
	ItemUICategory: any;
	GilShopInfo: any;
	Recipe: any;
	Leve: any;
	CraftLeve: any;
	LeveIssuer: any;
	Level: any;
	ENpcResident: any;
	TerritoryType: any;
	PlaceName: any;


	requestAllDataset = async () => {
		try {
			// Job
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/job`)
				.then(response => {
					// console.log('Job:', response);
					const data = response.data;
					this.Job = data;
				})
				.catch(error => {
					console.log(error);
				});

			// ParamGrow
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/param_grow`)
				.then(response => {
					// console.log('ParamGrow:', response);
					const data = response.data;
					this.ParamGrow = data;
				})
				.catch(error => {
					console.log(error);
				});

			// Price
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/price`)
				.then(response => {
					// console.log('Price:', response);
					const data = response.data;
					this.Price = data;
				})
				.catch(error => {
					console.log(error);
				});

			// Quest
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/quest`)
				.then(response => {
					// console.log('Quest:', response);
					const data = response.data;
					this.Quest = data;
				})
				.catch(error => {
					console.log(error);
				});

			// QuestRequirement
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/quest_requirement`)
				.then(response => {
					// console.log('QuestRequirement:', response);
					const data = response.data;
					this.QuestRequirement = data;
				})
				.catch(error => {
					console.log(error);
				});

			// Item
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/item`)
				.then(response => {
					// console.log('Item:', response);
					const data = response.data;
					this.Item = data;
				})
				.catch(error => {
					console.log(error);
				});

			// ItemUICategory
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/item_ui_category`)
				.then(response => {
					// console.log('ItemUICategory:', response);
					const data = response.data;
					this.ItemUICategory = data;
				})
				.catch(error => {
					console.log(error);
				});

			// GilShopInfo
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/gil_shop_info`)
				.then(response => {
					// console.log('GilShopInfo:', response);
					const data = response.data;
					this.GilShopInfo = data;
				})
				.catch(error => {
					console.log(error);
				});

			// Recipe
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/recipe`)
				.then(response => {
					// console.log('Recipe:', response);
					const data = response.data;
					this.Recipe = data;
				})
				.catch(error => {
					console.log(error);
				});

			// Leve
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/leve`)
				.then(response => {
					// console.log('Leve:', response);
					const data = response.data;
					this.Leve = data;
				})
				.catch(error => {
					console.log(error);
				});

			// CraftLeve
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/craft_leve`)
				.then(response => {
					// console.log('CraftLeve:', response);
					const data = response.data;
					this.CraftLeve = data;
				})
				.catch(error => {
					console.log(error);
				});

			// LeveIssuer
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/leve_issuer`)
				.then(response => {
					// console.log('LeveIssuer:', response);
					const data = response.data;
					this.LeveIssuer = data;
				})
				.catch(error => {
					console.log(error);
				});

			// Level
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/level`)
				.then(response => {
					// console.log('Level:', response);
					const data = response.data;
					this.Level = data;
				})
				.catch(error => {
					console.log(error);
				});

			// ENpcResident
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/e_npc_resident`)
				.then(response => {
					// console.log('ENpcResident:', response);
					const data = response.data;
					this.ENpcResident = data;
				})
				.catch(error => {
					console.log(error);
				});

			// TerritoryType
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/territory_type`)
				.then(response => {
					// console.log('TerritoryType:', response);
					const data = response.data;
					this.TerritoryType = data;
				})
				.catch(error => {
					console.log(error);
				});

			// PlaceName
			await axios.post(`${config.SERVER_API_URL_PREFIX}${this.datasetPublicPath}/place_name`)
				.then(response => {
					// console.log('PlaceName:', response);
					const data = response.data;
					this.PlaceName = data;
				})
				.catch(error => {
					console.log(error);
				});

			// =====  以下是对各表的二次加工  =====

			// 向 Quest 中加入 ParamGrow 的内容
			// 新增内容包含：任务的经验奖励
			// 遍历 this.Quest 中的每一个理符任务
			for (let i = 0; i < this.Quest.length; i++) {
				// 遍历 this.ParamGrow 中的每一个等级对象
				for (let j = 0; j < this.ParamGrow.length; j++) {
					// 如果当前遍历的 this.Quest 的等级与当前遍历的 this.ParamGrow 的等级对象相同
					if (this.Quest[i].quest_level == this.ParamGrow[j].level) {
						Object.assign(this.Quest[i], {
							quest_exp_reward: Math.floor(this.Quest[i].quest_exp_reward_factor * this.ParamGrow[j].quest_exp_modifier * (this.ParamGrow[j].quest_exp_scaler / 100))
						})
						break;
					}
				}
			}

			// 向 Quest 中加入 QuestRequirement 的内容
			// 新增内容包含：任务所需道具、数量、是否高品质、是否需要镶嵌魔晶石
			// 遍历 this.Quest 中的每一个任务对象
			for (let i = 0; i < this.Quest.length; i++) {
				// 遍历 this.QuestRequirement 中的每一个任务对象
				for (let j = 0; j < this.QuestRequirement.length; j++) {
					// 如果当前遍历的 this.Quest 的任务对象的id与当前遍历的 this.QuestRequirement 的任务对象的id相同
					if (this.Quest[i].quest_id == this.QuestRequirement[j].quest_id) {
						// 则开始将 this.QuestRequirement 的键值插入至 this.Quest
						for (let key in this.QuestRequirement[j]) {
							// 如果 this.Quest 中不存在当前遍历的键
							if (!(key in this.Quest[i])) {
								// 则插入该键与值
								Object.assign(this.Quest[i], {
									[key]: this.QuestRequirement[j][key]
								})
							}
						}
						break;
					}
				}
			}

			// 向 Item 中加入 ItemUICategory 的内容
			// 新增内容包含：物品分类名称、物品分类主顺序、物品分类次顺序
			// 遍历 this.Item 中的每一个物品对象
			for (let i = 0; i < this.Item.length; i++) {
				// 遍历 this.ItemUICategory 中的每一个物品类型
				for (let j = 0; j < this.ItemUICategory.length; j++) {
					// 如果当前遍历的 this.Item 的物品对象的UI分类id与当前遍历的 this.ItemUICategory 的UI分类id相同
					if (this.Item[i].item_ui_cate_id == this.ItemUICategory[j].item_ui_cate_id) {
						// 则开始将 this.ItemUICategory 的键值插入至 this.Item
						for (let key in this.ItemUICategory[j]) {
							// 如果 this.Item 中不存在当前遍历的键
							if (!(key in this.Item[i])) {
								// 则插入该键与值
								Object.assign(this.Item[i], {
									[key]: this.ItemUICategory[j][key]
								})
							}
						}
						break;
					}
				}
			}

			// 向 Item 中加入 GilShopInfo 的内容
			// 新增内容包含：物品是否可从商店购入、物品是否可从商店无条件购入
			// 遍历 this.Item 中的每一个物品对象
			for (let i = 0; i < this.Item.length; i++) {
				// 遍历 this.GilShopInfo 中的每一个物品对象
				for (let j = 0; j < this.GilShopInfo.length; j++) {
					// 如果当前遍历的 this.Item 的物品对象的id与当前遍历的 this.GilShopInfo 的物品对象的id相同
					if (this.Item[i].item_id == this.GilShopInfo[j].item_id) {
						// 则开始将 this.GilShopInfo 的键值插入至 this.Item
						for (let key in this.GilShopInfo[j]) {
							// 如果 this.Item 中不存在当前遍历的键
							if (!(key in this.Item[i])) {
								// 则插入该键与值
								Object.assign(this.Item[i], {
									[key]: this.GilShopInfo[j][key]
								})
							}
						}
						break;
					}
				}
			}

			// 向 Leve 中加入 CraftLeve 的内容
			// 新增内容包含：理符任务最大重复完成次数、理符任务所需物品、理符任务所需物品数量
			// 遍历 this.Leve 中的每一个理符任务
			for (let i = 0; i < this.Leve.length; i++) {
				// 遍历 this.CraftLeve 中的每一个理符任务
				for (let j = 0; j < this.CraftLeve.length; j++) {
					// 如果当前遍历的 this.Leve 的理符任务的id与当前遍历的 this.CraftLeve 的理符任务的id相同
					if (this.Leve[i].leve_id == this.CraftLeve[j].leve_id) {
						// 则开始将 this.CraftLeve 的键值插入至 this.Leve
						for (let key in this.CraftLeve[j]) {
							// 如果 this.Leve 中不存在当前遍历的键
							if (!(key in this.Leve[i])) {
								// 则插入该键与值
								Object.assign(this.Leve[i], {
									[key]: this.CraftLeve[j][key]
								})
							}
						}
						break;
					}
				}
			}

			// 向 Leve 中加入 LeveIssuer 的内容
			// 新增内容包含：理符任务发行者的位置id
			// 遍历 this.Leve 中的每一个理符任务
			for (let i = 0; i < this.Leve.length; i++) {
				// 遍历 this.LeveIssuer 中的每一个理符任务
				for (let j = 0; j < this.LeveIssuer.length; j++) {
					// 如果当前遍历的 this.Leve 的理符任务的id与当前遍历的 this.LeveIssuer 的理符任务的id相同
					if (this.Leve[i].leve_id == this.LeveIssuer[j].leve_id) {
						// 则开始将 this.LeveIssuer 的键值插入至 this.Leve
						for (let key in this.LeveIssuer[j]) {
							// 如果 this.Leve 中不存在当前遍历的键
							if (!(key in this.Leve[i])) {
								// 则插入该键与值
								Object.assign(this.Leve[i], {
									[key]: this.LeveIssuer[j][key]
								})
							}
						}
						break;
					}
				}
			}

			// 向 Level 中加入 ENpcResident 的内容
			// 新增内容包含：位置所对应的实体id、名称
			// 遍历 this.Level 中的每一个位置对象
			for (let i = 0; i < this.Level.length; i++) {
				// 遍历 this.ENpcResident 中的每一个实体对象
				for (let j = 0; j < this.ENpcResident.length; j++) {
					// 如果当前遍历的 this.Level 的实体id与当前遍历的 this.ENpcResident 的实体id相同
					if (this.Level[i].object_id == this.ENpcResident[j].object_id) {
						Object.assign(this.Level[i], {
							object_name: this.ENpcResident[j].object_name
						})
						break;
					}
				}
			}

			// 向 TerritoryType 中加入 PlaceName 的内容
			// 新增内容包含：每个区域id对应的区域名称
			// 遍历 this.TerritoryType 中的每一个区域对象
			for (let i = 0; i < this.TerritoryType.length; i++) {
				// 准备一个计数器来检测是否已经添加完成
				let breakSwitch = 0;
				// 遍历 this.PlaceName 中的每一个区域对象
				for (let j = 0; j < this.PlaceName.length; j++) {
					// 如果当前遍历的 this.TerritoryType 的 region_id 与当前遍历的 this.PlaceName 的区域id相同
					if (this.TerritoryType[i].region_id == this.PlaceName[j].place_id) {
						Object.assign(this.TerritoryType[i], {
							region_name: this.PlaceName[j].place_name
						})
						breakSwitch++;
					}
					// 如果当前遍历的 this.TerritoryType 的 zone_id 与当前遍历的 this.PlaceName 的区域id相同
					if (this.TerritoryType[i].zone_id == this.PlaceName[j].place_id) {
						Object.assign(this.TerritoryType[i], {
							zone_name: this.PlaceName[j].place_name
						})
						breakSwitch++;
					}
					// 如果当前遍历的 this.TerritoryType 的 place_id 与当前遍历的 this.PlaceName 的区域id相同
					if (this.TerritoryType[i].place_id == this.PlaceName[j].place_id) {
						Object.assign(this.TerritoryType[i], {
							place_name: this.PlaceName[j].place_name
						})
						breakSwitch++;
					}
					// 如果已经添加完成，则提前跳出循环
					if (breakSwitch == 3) break;
				}
			}

			// =====  以下是对各表的三次加工  =====

			// 向 Quest 中加入 Item 的内容，此表需要经过 QuestRequirement 二次加工的 Quest 作为前置
			// 新增内容包含：任务所需物品的名称和图标、任务所需物品所需镶嵌的魔晶石的名称和图标
			// 遍历 this.Quest 中的每一个任务
			for (let i = 0; i < this.Quest.length; i++) {
				// 每个任务最多可能需要交纳4件不同的物品，因此为4件物品作循环处理
				for (let k = 0; k < 4; k++) {
					// 如果当前物品id为空，则代表已循环完所有需要的物品，则提前结束循环
					if (this.Quest[i][`quest_item_id_${k + 1}`] == 0) continue;
					// 遍历 this.Item 中的每一个物品对象
					for (let j = 0; j < this.Item.length; j++) {
						// 如果当前遍历的 this.Quest 的所需物品id与当前遍历的 this.Item 的物品id相同
						if (this.Quest[i][`quest_item_id_${k + 1}`] == this.Item[j].item_id) {
							Object.assign(this.Quest[i], {
								[`quest_item_name_${k + 1}`]: this.Item[j].item_name,
								[`quest_item_nq_icon_url_${k + 1}`]: this.Item[j].item_nq_icon_url,
								[`quest_item_hq_icon_url_${k + 1}`]: this.Item[j].item_hq_icon_url
							})
							break;
						}
					}
				}
				// 每个任务最多可能有4件物品需要镶嵌魔晶石，因此为4件物品作循环处理
				for (let k = 0; k < 4; k++) {
					// 如果当前魔晶石id为空，则代表已循环完所有需要的物品，则提前结束循环
					if (this.Quest[i][`quest_item_materia_id_${k + 1}`] == 0) continue;
					// 如果当前魔晶石id为1，则代表可以是任何壹型魔晶石
					if (this.Quest[i][`quest_item_materia_id_${k + 1}`] == 1) {
						Object.assign(this.Quest[i], {
							[`quest_item_materia_name_${k + 1}`]: '任意壹型魔晶石',
							[`quest_item_materia_icon_url_${k + 1}`]: `${config.IMAGE_URL_PREFIX}/icon/020000/020232.png`
						});
						continue;
					}
					// 遍历 this.Item 中的每一个物品对象
					for (let j = 0; j < this.Item.length; j++) {
						// 如果当前遍历的 this.Quest 的所需物品id与当前遍历的 this.Item 的物品id相同
						if (this.Quest[i][`quest_item_materia_id_${k + 1}`] == this.Item[j].item_id) {
							Object.assign(this.Quest[i], {
								[`quest_item_materia_name_${k + 1}`]: this.Item[j].item_name,
								[`quest_item_materia_icon_url_${k + 1}`]: this.Item[j].item_nq_icon_url
							});
							break;
						}
					}
				}
			}

			// 向 Leve 中加入 Item 的内容，此表需要经过 CraftLeve 二次加工的 Leve 作为前置
			// 新增内容包含：理符任务所需物品的名称、图标
			// 遍历 this.Leve 中的每一个理符任务
			for (let i = 0; i < this.Leve.length; i++) {
				// 遍历 this.Item 中的每一个物品对象
				for (let j = 0; j < this.Item.length; j++) {
					// 如果当前遍历的 this.Leve 的所需物品id与当前遍历的 this.Item 的物品id相同
					if (this.Leve[i].leve_item_id == this.Item[j].item_id) {
						Object.assign(this.Leve[i], {
							leve_item_name: this.Item[j].item_name,
							leve_item_nq_icon_url: this.Item[j].item_nq_icon_url,
							leve_item_hq_icon_url: this.Item[j].item_hq_icon_url
						})
						break;
					}
				}
			}

			// 向 Level 中加入 TerritoryType 的内容，此表需要经过 PlaceName 二次加工的 TerritoryType 作为前置
			// 新增内容包含：位置所对应的区域的区域名称（额外包含 zone_id 用于为 Leve 表加入城内判断）
			// 遍历 this.Level 中的每一个位置对象
			for (let i = 0; i < this.Level.length; i++) {
				// 遍历 this.TerritoryType 中的每一个区域对象
				for (let j = 0; j < this.TerritoryType.length; j++) {
					// 如果当前遍历的 this.Level 的位置id与当前遍历的 this.TerritoryType 的位置id相同
					if (this.Level[i].territory_id == this.TerritoryType[j].territory_id) {
						Object.assign(this.Level[i], {
							zone_id: this.TerritoryType[j].zone_id,
							region_name: this.TerritoryType[j].region_name,
							zone_name: this.TerritoryType[j].zone_name,
							place_name: this.TerritoryType[j].place_name
						})
						break;
					}
				}
			}

			// =====  以下是对各表的四次加工  =====

			// 向 Quest 中加入 Level 的内容，此表需要经过 TerritoryType 三次加工的 Level 作为前置
			// 新增内容包含：任务发行者与接收者的名称、坐标、区域名称、区域图标
			// 遍历 this.Quest 中的每一个任务对象
			for (let i = 0; i < this.Quest.length; i++) {
				// 准备一个计数器来检测是否已完成添加
				let breakSwitch = 0;
				// 遍历 this.Level 中的每一个位置对象
				for (let j = 0; j < this.Level.length; j++) {
					// 提前准备区域id的图标
					let zoneIconUrl: number | string;
					switch (this.Level[j].zone_id) {
						case 500: zoneIconUrl = 60881; break;
						case 504: zoneIconUrl = 60883; break;
						case 506: zoneIconUrl = 60882; break;
						case 512: zoneIconUrl = 60884; break;
						case 513: zoneIconUrl = 60885; break;
						case 516: zoneIconUrl = 60886; break;
						case 3744: zoneIconUrl = 60887; break;
						default: zoneIconUrl = 60453;
					}
					zoneIconUrl = `${config.IMAGE_URL_PREFIX}/0${zoneIconUrl}_hr1.png`;
					// 如果当前遍历的 this.Quest 的任务的发行者实体id与当前遍历的 this.Level 的实体id相同
					if (this.Quest[i].quest_issuer_object_id == this.Level[j].object_id) {
						// 则开始将 this.Level 的键值插入至 this.Quest
						Object.assign(this.Quest[i], {
							quest_issuer_x: this.Level[j].level_x,
							quest_issuer_y: this.Level[j].level_z,
							quest_issuer_name: this.Level[j].object_name,
							quest_issuer_reigon_name: this.Level[j].region_name,
							quest_issuer_zone_name: this.Level[j].zone_name,
							quest_issuer_place_name: this.Level[j].place_name,
							quest_issuer_zone_icon_url: zoneIconUrl
						})
						breakSwitch++;
					}
					// 如果当前遍历的 this.Quest 的理符任务的接收者位置id与当前遍历的 this.Level 的位置id相同
					if (this.Quest[i].quest_receiver_object_id == this.Level[j].object_id) {
						// 则开始将 this.Level 的键值插入至 this.Quest
						Object.assign(this.Quest[i], {
							quest_receiver_x: this.Level[j].level_x,
							quest_receiver_y: this.Level[j].level_z,
							quest_receiver_name: this.Level[j].object_name,
							quest_receiver_reigon_name: this.Level[j].region_name,
							quest_receiver_zone_name: this.Level[j].zone_name,
							quest_receiver_place_name: this.Level[j].place_name,
							quest_receiver_zone_icon_url: zoneIconUrl
						})
						breakSwitch++;
					}
					// 如果已经添加完成，则提前跳出循环
					if (breakSwitch == 2) break;
				}
			}

			// 向 Leve 中加入 Level 的内容，此表需要经过 TerritoryType 三次加工的 Level 作为前置
			// 新增内容包含：理符任务发行者与接收者的名称、坐标、区域名称、区域图标、是否处于城内区域
			// 遍历 this.Leve 中的每一个理符任务
			for (let i = 0; i < this.Leve.length; i++) {
				// 准备一个计数器来检测是否已完成添加
				let breakSwitch = 0;
				// 遍历 this.Level 中的每一个位置对象
				for (let j = 0; j < this.Level.length; j++) {
					// 提前准备区域id的图标
					let zoneIconUrl: number | string;
					switch (this.Level[j].zone_id) {
						case 500: zoneIconUrl = 60881; break;
						case 504: zoneIconUrl = 60883; break;
						case 506: zoneIconUrl = 60882; break;
						case 512: zoneIconUrl = 60884; break;
						case 513: zoneIconUrl = 60885; break;
						case 516: zoneIconUrl = 60886; break;
						case 3744: zoneIconUrl = 60887; break;
						default: zoneIconUrl = 60453;
					}
					zoneIconUrl = `${config.IMAGE_URL_PREFIX}/0${zoneIconUrl}_hr1.png`;
					// 如果当前遍历的 this.Leve 的理符任务的发行者位置id与当前遍历的 this.Level 的位置id相同
					if (this.Leve[i].leve_issuer_level_id == this.Level[j].level_id) {
						// 则开始将 this.Level 的键值插入至 this.Leve
						Object.assign(this.Leve[i], {
							leve_issuer_x: this.Level[j].level_x,
							leve_issuer_y: this.Level[j].level_z,
							leve_issuer_name: this.Level[j].object_name,
							leve_issuer_reigon_name: this.Level[j].region_name,
							leve_issuer_zone_name: this.Level[j].zone_name,
							leve_issuer_place_name: this.Level[j].place_name,
							leve_issuer_in_city: this.cityZoneIdList.includes(this.Level[j].zone_id) ? true : false,
							leve_issuer_zone_icon_url: zoneIconUrl
						})
						breakSwitch++;
					}
					// 如果当前遍历的 this.Leve 的理符任务的接收者位置id与当前遍历的 this.Level 的位置id相同
					if (this.Leve[i].leve_receiver_level_id == this.Level[j].level_id) {
						// 则开始将 this.Level 的键值插入至 this.Leve
						Object.assign(this.Leve[i], {
							leve_receiver_x: this.Level[j].level_x,
							leve_receiver_y: this.Level[j].level_z,
							leve_receiver_name: this.Level[j].object_name,
							leve_receiver_reigon_name: this.Level[j].region_name,
							leve_receiver_zone_name: this.Level[j].zone_name,
							leve_receiver_place_name: this.Level[j].place_name,
							leve_receiver_in_city: this.cityZoneIdList.includes(this.Level[j].zone_id) ? true : false,
							leve_receiver_zone_icon_url: zoneIconUrl
						})
						breakSwitch++;
					}
					// 如果已经添加完成，则提前跳出循环
					if (breakSwitch == 2) break;
				}
			}
		} catch (error) {
			console.log(error);
		}
	}
}

export default new Dataset();