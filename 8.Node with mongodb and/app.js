import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express();

app.use(cors());
mongoose.connect("mongoDB://127.0.0.1:27017/employeeDB").then



app.listen(3000)