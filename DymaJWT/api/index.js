import express from "express";
import cookieParser from "cookie-parser";
import { connectDatabase } from "./database/index.js";
import usersRouter from "./routes/users.js";
import authRouter from "./routes/auth.js";

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/users", usersRouter);
app.use("/api/auth", authRouter);

// Démarrage
async function start() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
}

start();
