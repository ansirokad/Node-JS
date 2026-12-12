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
        required: true,
        unique: true
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
    }
});

const category = mongoose.model("category", categorySchema);

// product

const productShema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true,
    },
    stock: {
        type: String,
        required: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    }
}, { timestamps: true })

const Product = mongoose.model("product", productShema);


const blogSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    }
});

const Blog = mongoose.model("blog", blogSchema);

// Add Category
app.get("/addcategory", async (req, res) => {
    await category.create({
        categoryname: "Pet Supplies",
        image: "https://www.instacart.com/image-server/www.instacart.com/assets/domains/store_configuration/creative_asset/1672/Bi8K2CMBTgy2SV3FLgrX_2114594e-692c-4fce-a3f0-455ac38fac95.jpg",
        description: "Pet Supplies"
    })
    res.status(200).json({
        msg: "Category created successfully",
        category
    })
})

// All category

app.get("/allcategory", async (req, res) => {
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


// Add product

app.post("/addproduct", async (req, res) => {
    const productdata = await Product.create(req.body);
    console.log(productdata);

      res.status(200).json({
    msg :"Product added successfully"
  })
})

// Get All Product

app.get("/getproducts",async(req,res)=>{
    const allProducts = await Product.find().populate("category");
    res.json({
        msg : "All Product",
        allProducts
    })
})



app.listen(process.env.PORT, () => {
    console.log("Server running...");
})