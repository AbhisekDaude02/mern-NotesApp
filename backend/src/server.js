import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import Path from "path";
import notesrouter from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import { rateLimiter } from "./middleware/ratelimiter.js";
import path from "path";
//! This line of code is used to use the .env file in the for connecting the Database
dotenv.config();

const app = express();

const PORT = process.env.PORT || 5001;
const __dirname =  path.resolve();

//! We call the function named as the connectDB which is defined in the db.js file 

//! MIddleWare

//! This middleware is used to help to fect the api from backend to forntend it provide security support
if(process.env.NODE_ENV !== "production"){
app.use(cors({
  origin:"http://localhost:5173",//! Fortend url
}));
}

//TODO this middleware wil parse  JSON bodies: req.body
app.use(express.json());
//! This MiddleWare is helps use to prevent from the multiple user req which cause our server crashed 
app.use(rateLimiter);


//! This line of the code is used to make the routes and we call the function named as the notesrouter which is defined in the notesRoutes.js
app.use("/api/notes", notesrouter);
if(process.env.NODE_ENV === "production"){
  app.use(express.static(path.join(__dirname,"../frontend/dist")));
app.get("*",(req,res)=>{
  res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
});
}


//? This helps use to connet the database first and then only our server is runed 
connectDB().then(()=>{
app.listen(PORT, () => {
  console.log(`server is running at the port:${PORT}`);
});
});

