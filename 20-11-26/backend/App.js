import express from "express";
import cors from "cors"

const app = express();
app.use(express.json());
app.use(cors());

app.get("/",(req,res)=>{
    res.json({
       msg : "Home Page"
    })
});

app.listen(3000,()=>{
    console.log("server running : http://localhost:3000")
});