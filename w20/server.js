const express = require("express");
const mongoose =require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/Bookdb")
.then(console.log("Mongodb connected"))
.catch(err => console.log(err))

const bookschema = new mongoose.Schema({
    title: String,
    author: String,
    price: Number,
    genre: String
});

const Books = mongoose.model("Books",bookschema);

app.get("/view",async (req,res)=>{
    let data = await Books.find();
    res.send("displayed");
})

app.post("/add",async(req,res)=>{
    let data = new Books(req.body);
    data.save();
    res.send("added");
});

app.put("/update/:id",async(req,res)=>{
    await Books.findByIdAndUpdate(req.params.id,req.body);
    res.send("Updated");
});

app.delete("/delete/:id", async(req,res)=>{
    await Books.findByIdAndDelete(req.params.id);
    res.send("deleted");
});

app.listen(3000,()=>{
    console.log("running on http://localhost:3000");
});
