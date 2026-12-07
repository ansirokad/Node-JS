import express from "express";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));

// http://localhost:3000/
app.get("/",(req,res)=>{
    res.json({
        msg : "Home Page"
    })
});

// http://localhost:3000/register
app.post("/register",(req,res)=>{
    console.log(req.body);
    res.json({
        msg : "Registration Successfully",
        data : req.body
    })
})

// http://localhost:3000/profile
app.get("/profile/:name",(req,res)=>{
    console.log(req.params);
    res.json({
        msg : "Profile Page",
        data : req.params
    })
})

app.listen(3000,()=>{
    console.log("Server Running...");
});