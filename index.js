import express from "express";
import mongoose from "mongoose";
import { userModel } from "./model/userSchema.js";
import bcrypt from "bcrypt";
const app = express();
const Port = 4000;

const MONGODB_URI =
  "mongodb+srv://darisha:darisha@cluster0.x989vbt.mongodb.net/";
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Mongo db connected...");
  })
  .catch((err) => {
    console.log(err);
  });

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running...");
});

app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400).json({
      message: "Required Fields are missing!",
      status: false,
    });
  } else {
    res.status(200).json({
      message: "User Create",
      status: true,
    });
  }

  const encryptPassword = await bcrypt.hash(password, 10);

  let userObj = {
    name,
    email,
    password: encryptPassword,
  };

  const createData = await userModel.create(userObj);

  res.json({
    message: "User create successfully!",
    data: createData,
  });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({
      message: "Required Fields are missing!",
      status: false,
    });
    return;
  } 

  const getData = await userModel.findOne({email});

  if(!getData) {
    res.status(401).json({
        message: "Invalid credentials..."
    });
    return;
  }

  const comparePassword = await bcrypt.compare(password, getData.password);

  if(!comparePassword) {
    res.status(404).json({
        message: "Invalid password..."
    });
    return;
  }

  res.json({
    message: "login successfully!"
  })
});

app.listen(Port, () => {
  console.log("Server is running!");
});
