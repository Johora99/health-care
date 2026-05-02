import express, { Application, Request, Response } from "express";
import { specialtyRoute } from "./module/specialty/specialty.route";
import { IndexRoutes } from "./routes";

const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

app.use('/api/v1', IndexRoutes)
app.get('/', (req: Request, res: Response)=>{
  res.send("Hello World")
})

export default app;