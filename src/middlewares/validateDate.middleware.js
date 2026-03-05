import moment from "moment-hijri";

export const validateDate = (req, res, next) => {
	const date = req.query.date;

	if (!date) {
		return res.status(400).json({
			status: 400,
			error: "Bad Request",
			message: "Please provide a date",
		});
	}

	if (!moment(date, "YYYY-MM-DD", true).isValid()) {
		return res.status(400).json({
			status: 400,
			error: "Bad Request",
			message: "Invalid date format. Use YYYY-MM-DD",
		});
	}

	next();
};
