import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Faculty from "./models/Faculty.js";
import Attendance from "./models/Attendance.js";
import auth from "./middleware/auth.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("db connected")
}).catch(() => {
    console.log("db error")
})

app.post("/addfaculty", async (req, res) => {

    const user = req.body;

    if (user.password !== user.confirmPassword) {
        return res.json({
            msg: "Password and Confirm Password do not match"
        });
    }

    const userData = await Faculty.findOne({
        email: user.email
    });

    if (userData) {
        return res.json({
            msg: "Faculty already exists"
        });
    }

    const hashpassword = await bcrypt.hash(user.password, 10);

    const data = await Faculty.create(
        {
            ...user,
            password: hashpassword,
            confirmPassword: hashpassword
        }
    );

    res.json({
        msg: "Faculty added successfully",
        data: data
    });
});

app.post("/login", async (req, res) => {

    const email = req.body.email;

    const data = await Faculty.findOne({ email: email });

    if (!data) {
        return res.json({
            msg: "Faculty not found"
        });
    }

    const isLogin = await bcrypt.compare(req.body.password, data.password);

    if (!isLogin) {
        return res.json({
            msg: "Invalid Password"
        });
    }

    const token = jwt.sign(
        { email: data.email },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1h" }
    );

    return res.json({
        msg: "Login successfully",
        token: token
    });

});

app.post("/markattendance", async (req, res) => {

    const data = req.body;

    const faculty = await Faculty.findOne({
        name: data.employeeName
    });

    if (!faculty) {
        return res.json({
            msg: "Faculty not found"
        });
    }

    const attendance = await Attendance.create({
        ...data,
        employeeEmail: faculty.email,
        mark: faculty._id
    });

    res.json({
        msg: "Attendance marked successfully",
        data: attendance
    });

});

app.get("/todayattendance", async (req, res) => {

    const today = req.body.date;

    const data = await Attendance.find({ date: today });

    res.json({
        msg: "Today's Attendance",
        data: data
    });

});

app.get("/getattendance", auth, async (req, res) => {

    const data = await Attendance.find({
        employeeEmail: req.faculty.email
    });

    res.json({
        msg: "Attendance fetched successfully",
        data: data
    });

});


app.get("/", (req, res) => {
    res.json({
        msg: "Employee Attendance API"
    });
});



app.listen(process.env.PORT, () => {
    console.log("Server is running ...");
});
