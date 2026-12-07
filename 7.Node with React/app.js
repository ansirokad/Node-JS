import express from "express" ;

import mongoose from "mongoose";

const app = express();
app.use(cors());

mongoose.connect("mongodb://localhost:27017/moviedb").then(()=>{
    console.log("Mongo DB Connected");
}).catch(()=>{
    console.log("DB Error");
})

//Create Schema
const movieSchema = mongoose.Schema({
    title : String,
    genre : String,
    director : String
});

const movie = mongoose.model("movie",movieSchema);

app.get("/",async(req,res)=>{
    const allmovies = await movie.find();

    res.json({
        msg : "Welcome to Home Page",
        movies : allmovies
    });
})

app.listen(3000)