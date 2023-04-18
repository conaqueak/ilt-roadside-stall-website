export default function generateCaptchaCode(canvasElementId: string): string {
	// 获取随机数字
	function getRandomNumber(min: number, max: number): number {
		return Math.trunc(Math.random() * (max - min) + min);
	}
	// 获取随机颜色
	function getRandomColor(min: number, max: number): string {
		return `rgb(${getRandomNumber(min, max)}, ${getRandomNumber(min, max)}, ${getRandomNumber(min, max)})`
	}

	const width = 154 * 2; // 默认值为 154 * 2
	const height = 42 * 4; // 默认值为 42 * 4
	const canvas: any = document.getElementById(canvasElementId);
	const ctx = canvas.getContext('2d');

	// 设置背景颜色
	ctx.fillStyle = getRandomColor(180, 230);
	// 绘制背景
	ctx.fillRect(0, 0, width, height);

	// 验证码字符池
	const characterSet = '123456789ABCDEFGHIJKLMNPQRSTUVWXYZ';
	const verificationCodeLength = 6;
	let verificationCode = '';
	for (let i = 0; i < verificationCodeLength; i++) {
		// 随机获取验证码字符池中的一个字符
		const character = characterSet[getRandomNumber(0, characterSet.length)];
		verificationCode += character;
		// 随机获取倾斜角度
		const rotation = getRandomNumber(-30, 30);
		// 设置字体
		ctx.font = `${getRandomNumber(56, 84)}px Simhei`;
		// 设置文字基线
		ctx.textBaseline = 'top';
		// 设置文字颜色
		ctx.fillStyle = getRandomColor(80, 150);
		// 保存
		ctx.save();

		ctx.translate(45 * i + 20, 35);
		ctx.rotate(rotation * Math.PI / 180);
		ctx.fillText(character, 0, 0);
		ctx.restore();
	}

	// 生成干扰线段
	for (let i = 0; i < 5; i++) {
		ctx.beginPath();
		ctx.moveTo(getRandomNumber(0, width), getRandomNumber(0, height));
		ctx.lineTo(getRandomNumber(0, width), getRandomNumber(0, height));
		ctx.strokeStyle = getRandomColor(80, 150);
		ctx.closePath();
		ctx.stroke();
	}

	// 生成干扰点阵
	for (let i = 0; i < 40; i++) {
		ctx.beginPath();
		ctx.arc(getRandomNumber(0, width), getRandomNumber(0, height), 1, 0, 2 * Math.PI);
		ctx.closePath();
		ctx.fillStyle = getRandomColor(80, 150);
		ctx.fill();
	}

	return verificationCode.toUpperCase();
}