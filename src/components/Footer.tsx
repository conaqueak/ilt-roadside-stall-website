import * as React from 'react';
import { observer } from 'mobx-react';

export default observer(function Footer(props: any) {
	return (
		<div id="component-footer">
			<div className="container">
				<div className="author">
					<div>本站为玩家自制网站</div>
					<div>由 凍檸茶@柔风海湾 为您呈现</div>
					<div>以下是本站使用的图像资源所有者版权信息</div>
				</div>
				<div className="extra">
					<div className="label">
						<img src="https://oss.coinaqrs.com/ffxiv/image/website/label_ps.png" />
						<img src="https://oss.coinaqrs.com/ffxiv/image/website/label_pc.png" />
						<img src="https://oss.coinaqrs.com/ffxiv/image/website/label_mac.png" />
						<img src="https://oss.coinaqrs.com/ffxiv/image/website/label_steam.png" />
						<img src="https://oss.coinaqrs.com/ffxiv/image/website/label_esrbteen.png" />
						<img src="https://oss.coinaqrs.com/ffxiv/image/website/label_esrbprivacy.png" />
					</div>
					<div className="line"></div>
					<div className="text">
						<div>&copy; 2010 - 2023 SQUARE ENIX CO., LTD. All Rights Reserved.</div>
						<div>FINAL FANTASY, FINAL FANTASY XIV, FFXIV, SQUARE ENIX, and the SQUARE ENIX logo are registered trademarks or trademarks of Square Enix Holdings Co., Ltd.</div>
						<div>ENDWALKER, SHADOWBRINGERS, STORMBLOOD, HEAVENSWARD, and A REALM REBORN are registered trademarks or trademarks of Square Enix Co., Ltd.</div>
						<div>All trademarks are property of their respective owners.</div>
					</div>
				</div>
			</div>
		</div>
	);
});