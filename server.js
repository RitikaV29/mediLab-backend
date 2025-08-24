import express from "express";
import connectDB from "./db.js";
import cors from "cors";
import labRoutes from "./routes/labRoutes.js";
import authRoutes from "./routes/authRoutes.js";
const app = express();
app.use(express.json());
app.use(cors());
connectDB();
app.use("/api/auth",authRoutes);
app.use("/api/labs",labRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port 5000");
});
console.log("Lab routes imported successfully");