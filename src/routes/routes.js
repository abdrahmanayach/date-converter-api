import express from "express";
import {
	gregorianToHijriController,
	hijriToGregorianController,
} from "../controllers/date.controller.js";
import { validateDate } from "../middlewares/validateDate.middleware.js";

const router = express.Router();

router.get("/gregorian-to-hijri", validateDate, gregorianToHijriController);
router.get("/hijri-to-gregorian", validateDate, hijriToGregorianController);

export default router;
