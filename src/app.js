import express from "express";
import datesRouter from "./routes/routes.js";

const app = express();

app.use("/api", datesRouter);

app.listen(3000, () => {
	console.log("Server is running on port 3000");
});
