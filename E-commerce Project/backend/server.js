import express from "express";
import mongoose from "mongoose"
import dotenv from "dotenv"
import bcrypt from "bcryptjs"
import cors from "cors"

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("db connected")
}).catch(() => {
    console.log("db error")
})

// Category

const categorySchema = mongoose.Schema({
    categoryname: {
        type: String,
        require: true,
        unique :true
    },
    image: {
        type: String,
        require: true
    },
    description: {
        type: String,
        require: true,
    }
});

const category = mongoose.model("category", categorySchema);

// product

const productShema = mongoose.Schema({
        title: {
        type: String,
        require: true,
        unique :true
    },
    image: {
        type: String,
        require: true
    },
    price: {
        type: String,
        require: true,
    },
    category:{
        type : mongoose.Schema.ObjectId,
        ref : "category",
    }
})

const Product = mongoose.model("product", productShema);


// Add Category
app.get("/addcategory",async(req,res)=>{
    await category.create({
        categoryname : "Office Products",
        image : "https://blog.a2boffice.co.uk/wp-content/uploads/2026/05/How-to-Choose-Office-Stationery-0514-800x800.webp",
        description : "Office Products"
    })
    res.status(200).json({
        msg : "Category created successfully",
        category
    })
})

// All category

app.get("/allcategory",async(req,res)=>{
     const allcategory = await category.find();
         res.status(200).json({
            msg: "All categories fetched successfully",
            allcategory
        });
})
// const user = {
//     username: "Ansi",
//     email: " ansirokad29@gmail.com",
//     password: "1234"
// }

// app.get("/admin", async (req, res) => {
//     const hashpassword = await bcrypt.hash(user.password, 10);
//     await admin.create(
//         {
//             ...user,
//             password: hashpassword
//         }
//     )

//     res.json({ msg : "admin created successfully"})
// })


app.listen(process.env.PORT, () => {
    console.log("Server running...");
})