import mongoose from "mongoose";

const studentSchema =  mongoose.Schema({
    email : String,
    password : String
});

export const student = mongoose.model("student",studentSchema);