import "dotenv/config";
import express from "express";
import eventRoutes from "./routes/event.routes";

console.log("DB module sees DATABASE_URL:", process.env.DATABASE_URL);

const app = express();

app.use(express.json());

// 👇 THIS IS CRITICAL
app.use("/", eventRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
