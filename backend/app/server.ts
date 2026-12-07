import express from "express";
import dotenv from "dotenv";
import * as path from "path";
import { fileURLToPath } from "url";
import teamRoutes from "./routes/teamRoutes.js";
import guestRoutes from "./routes/guestRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import cors from "cors";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", "..", ".env") });

const frontendUrl = process.env.FRONTEND_URL;

if (!frontendUrl) {
  console.error("FRONTEND_URL is not configured.");
  process.exit(1);
}

app.use(
  cors({
    origin: frontendUrl,
    credentials: true,
  }),
);

// parser
app.use(express.json());

//routes
app.use("/team", teamRoutes);
app.use("/guest", guestRoutes);
app.use("/payment", paymentRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

process.on("SIGINT", () => {
  console.log("Server shutting down...");
  process.exit();
});
