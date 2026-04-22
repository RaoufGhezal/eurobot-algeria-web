require("dotenv").config();
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import { adminRouter } from "./routes/admin.routes";
import { teamRouter } from "./routes/teams.routes";
import { macthRouter } from "./routes/matches.routes";

import { connectDB } from "./config/connectDB";

connectDB();

let app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const allowedOrigins = process.env.origin
  ? process.env.origin.split(",").map((origin) => origin.trim())
  : [];

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
  }),
);

app.use("/api/admin", adminRouter);
app.use("/api/teams", teamRouter);
app.use("/api/matches", macthRouter);

let port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
