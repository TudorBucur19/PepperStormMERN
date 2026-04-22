import express from "express";
import dotenv from "dotenv";

import recipesRoutes from "./routes/recipesRoutes.ts";
import { connectDB } from "./config/db.js";

dotenv.config({ quiet: true });
const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use("/recipes", recipesRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
