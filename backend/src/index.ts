import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
	res.json({ status: "UP", message: "Fintech Backend Running Smoothly" });
});

app.listen(PORT, () => {
	console.log(`Server blasting off on port ${PORT}`);
});
