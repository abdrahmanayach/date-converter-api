import { gregorianToHijri, hijriToGregorian } from "../utils/converter.js";

export const gregorianToHijriController = (req, res) => {
	const date = req.query.date;
	const hijri = gregorianToHijri(date);
	res.json({
		status: 200,
		date: hijri,
	});
};

export const hijriToGregorianController = (req, res) => {
	const date = req.query.date;
	const gregorian = hijriToGregorian(date);
	res.json({
		status: 200,
		date: gregorian,
	});
};
