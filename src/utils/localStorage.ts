import jwtDecode from "jwt-decode";

export function getJWTDecodedFromLocalStorage() {
	if (localStorage.getItem('token') != null) {
		const token: any = localStorage.getItem('token');
		return jwtDecode(token);
	} else {
		return null;
	}
}