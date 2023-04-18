export function format(dateObject: Date) {
	const time = new Date(dateObject);
	let year = time.getFullYear();
	let month: number | string = time.getMonth() + 1;
	let date: number | string = time.getDate();
	let hour: number | string = time.getHours();
	let minute: number | string = time.getMinutes();
	let second: number | string = time.getSeconds();
	if (month < 10) month = `0${month}`;
	if (date < 10) date = `0${date}`;
	if (hour < 10) hour = `0${hour}`;
	if (minute < 10) minute = `0${minute}`;
	if (second < 10) second = `0${second}`;

	return `${year}年${month}月${date}日 ${hour}:${minute}:${second}`;
}

export function format2(dateObject: Date) {
	const time = new Date(dateObject);
	let year = time.getFullYear();
	let month: number | string = time.getMonth() + 1;
	let date: number | string = time.getDate();
	let hour: number | string = time.getHours();
	let minute: number | string = time.getMinutes();
	let second: number | string = time.getSeconds();
	if (month < 10) month = `0${month}`;
	if (date < 10) date = `0${date}`;
	if (hour < 10) hour = `0${hour}`;
	if (minute < 10) minute = `0${minute}`;
	if (second < 10) second = `0${second}`;

	return `${year}/${month}/${date} ${hour}:${minute}:${second}`;
}