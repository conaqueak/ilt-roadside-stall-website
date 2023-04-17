// 检查两项数据是否相等
export function simpleDataEqualCheck(data1: string | number, data2: string | number): boolean {
	if (data1 != data2) {
		return false;
	} else {
		return true;
	}
}

// 检查数组中是否存在重复项
export function arrayRepeatCheck(array: Array<any>): boolean {
	let result = false;
	for (let i = 0; i < array.length; i++) {
		for (let j = i; j < array.length; j++) {
			if (array[i] != array[j]) result = true;
			break;
		}
		if (result == true) break;
	}
	return result;
}

// 检查数组中是否存在指定值
export function arrayValueCheck(array: Array<any>, value: any): boolean {
	for (let i in array) {
		if (array[i] == value) return true;
	}
	return false;
}

export function arrayEqualCheck(array1: any, array2: any): boolean {
	// 如果任意数组为无效值，直接返回不相等
	if (!array1 || !array2) return false;
	// 对比数组长度
	if (array1.length != array2.length) return false;
	for (let i = 0, l = array1.length; i < l; i++) {
		// 检查是否存在多维数组
		if (array1[i] instanceof Array && array2[i] instanceof Array) {
			// 检查数组内的多维数组是否相等
			if (!this.arrayEqualCheck(array1[i], array2[i])) return false;
		} else if (array1[i] instanceof Object && array2[i] instanceof Object) {
			// 比较含有的对象是否相等
			if (!this.objectEqualCheck(array1[i], array2[i])) return false;
		} else if (array1[i] != array2[i]) {
			return false;
		}
	}
	return true;
}

export function objectEqualCheck(object1: any, object2: any): boolean {
	//For the first loop, we only check for types
	for (let propName in object1) {
		//Check for inherited methods and properties - like .equals itself
		//Return false if the return value is different
		if (object1.hasOwnProperty(propName) != object2.hasOwnProperty(propName)) {
			return false;
		}
		//Check instance type
		else if (typeof object1[propName] != typeof object2[propName]) {
			//Different types => not equal
			return false;
		}
	}
	//Now a deeper check using other objects property names
	for (let propName in object2) {
		//We must check instances anyway, there may be a property that only exists in object2
		//I wonder, if remembering the checked values from the first loop would be faster or not
		if (object1.hasOwnProperty(propName) != object2.hasOwnProperty(propName)) {
			return false;
		} else if (typeof object1[propName] != typeof object2[propName]) {
			return false;
		}
		//If the property is inherited, do not check any more (it must be equa if both objects inherit it)
		if (!object1.hasOwnProperty(propName)) continue;

		//Now the detail check and recursion

		//This returns the script back to the array comparing
		/**REQUIRES Array.equals**/
		if (object1[propName] instanceof Array && object2[propName] instanceof Array) {
			// recurse into the nested arrays
			if (!this.arrayEqualCheck(object1[propName], object2[propName])) return false;
		} else if (object1[propName] instanceof Object && object2[propName] instanceof Object) {
			// recurse into another objects
			if (!this.objectEqualCheck(object1[propName], object2[propName])) return false;
		}
		//Normal value comparison for strings and numbers
		else if (object1[propName] != object2[propName]) {
			return false;
		}
	}
	//If everything passed, let's say YES
	return true;
}