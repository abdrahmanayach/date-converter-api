import moment from "moment-hijri";

export const gregorianToHijri = (date) => {
	const hijri = moment(date, "YYYY-MM-DD").locale("en").format("iYYYY-iMM-iDD");
	return hijri;
};

export const hijriToGregorian = (date) => {
	const gregorian = moment(date, "iYYYY-iMM-iDD")
		.locale("en")
		.format("YYYY-MM-DD");
	return gregorian;
};
