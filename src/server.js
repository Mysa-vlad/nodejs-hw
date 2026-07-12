import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from 'pino-http';
import dotenv from 'dotenv';


const app = express();
dotenv.config()
const PORT = parseInt(process.env.PORT, 10) || 3000;


app.use(cors())
app.use(express.json());
app.use(helmet());
app.use(pinoHttp());


app.get("/notes", (req, res) =>{
    res.status(200).json(
        {
            "message": "Retrieved all notes"
        }
    )
})
app.get("/notes/:noteId", (req, res)=>{
    const { noteId} = req.params;
    res.status(200).json(
        {
            "message": `Retrieved note with ID: ${noteId}`
        }
    )
})
app.get('/test-error', (req, res, next) => {
  throw new Error('Simulated server error');
});



app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});
app.use((err, req, res, next) => {
  res.status(500).json({
    status: 500,
    message: 'Something went wrong',
    data: {
      message: err.message || 'Internal Server Error',
    },
  });
});
app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});