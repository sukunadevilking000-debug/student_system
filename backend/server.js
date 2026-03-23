const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://sukunadevilking000_db_user:Msbt1TQQLO4KTjG1@student0.qqjps7h.mongodb.net/?appName=student0")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const storage = multer.diskStorage({
    destination: "./uploads",
    filename: (req, file, cb) => {
        cb(null, Date.now() + file.originalname);
    }
});

const upload = multer({ storage });

const UserSchema = new mongoose.Schema({
    name: String,
    username: String,
    password: String,
    photo: String
});

const User = mongoose.model("User", UserSchema);

app.post("/register", upload.single("photo"), async (req, res) => {
    const hashed = await bcrypt.hash(req.body.password, 10);

    const user = new User({
        name: req.body.name,
        username: req.body.username,
        password: hashed,
        photo: req.file.filename
    });

    await user.save();
    res.json({ message: "Registered Successfully" });
});

app.post("/login", async (req, res) => {
    const user = await User.findOne({ username: req.body.username });

    if (!user) return res.json({ message: "User not found" });

    const match = await bcrypt.compare(req.body.password, user.password);

    if (match) {
        res.json({ message: "Login Success" });
    } else {
        res.json({ message: "Wrong Password" });
    }
});

app.listen(5000, () => console.log("Server running on 5000"));