import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app=express();
const PORT = process.env.PORT || 5001;


//middleware
app.use(cors(
    {
        origin: "http://localhost:5173",
    }
)); //enable CORS for all routes
app.use(express.json()); //to parse JSON request bodies: req.body()
app.use(rateLimiter); //apply rate limiter middleware to all routes
 
    
    app.use("/api/notes",notesRoutes);
    
    
connectDB().then(()=>{
    app.listen(PORT, () => {
        console.log(`Server is running on port:${PORT}`);
    // process.exit(1) //exit with failure 
    });
})
