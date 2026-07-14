import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from 'dotenv';
import { connectMongoDB } from "./db/connectMongoDB.js";
import { logger } from "./middleware/logger.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";
import { errorHandler } from "./middleware/errorHandler.js";
import router from "./routes/notesRoutes.js";
const app = express();
dotenv.config()
const PORT = parseInt(process.env.PORT, 10) || 3000;


app.use(cors())
app.use(express.json());
app.use(router);
app.use(helmet());
app.use(logger);



app.use(notFoundHandler);
app.use(errorHandler);

await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});