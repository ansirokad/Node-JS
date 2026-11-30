import { student } from "../models/studentModel.js";
import bcrypt from "bcryptjs"

export const Register = async (req, res) => {
  console.log(req.body.password);

  const hashPassword = await bcrypt.hash(req.body.password, 10);

  const userData = await student.findOne({ email: req.body.email });
  if (!userData) {
    if (req.body.password == req.body.confirmpsw) {
      await student.create({ email: req.body.email, password: hashPassword });
      res.status(200).json({
        msg: "Student Added Successfully!"
      })
    } else {
      res.status(202).json({
        msg: "Password dosen't match!"
      })
    }
  } else {
    res.status(202).json({
      msg: "User Already Exist!"
    })
  }
}

export const Login = async(req,res) =>{
  console.log("req.body : ",req.body);
  console.log("req.params : ",req.params);
  console.log("req.query : ",req.query);
  console.log("Request Receive");
}