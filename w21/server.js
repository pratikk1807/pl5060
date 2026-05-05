const express = require("express");
const mongoose = require("mongoose");
// const bodyParser = require(body-parser);

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/employeeDb")
    .then(console.log("Mongodb Connected"))
    .catch(err => console.log(err));


const empSchema = new mongoose.Schema({
    name: String,
    department: String,
    designation: String,
    salary: Number,
    joiningDate: String
});

const Employee = mongoose.model("Employee",empSchema);

app.post("/add", async(req,res)=> {
    const emp = new Employee(req.body);
    await emp.save();
    ress.send("Employee Added");
});

app.get("/view",async(req,res)=>{
    const emp = await Employee.find();
    res.json(data);
});

app.put("/update/:id",async(req,res)=>{
    await Employee.findByIdAndUpdate(req.params.id,req.body);
    res.send("Updated");
});

app.delete("/delete/:id", async(req,res)=>{
    await Employee.findByIdAndDelete(req.params.id);
    res.send("deleted");
});

app.listen(3000,()=>{
    console.log("running on http://localhost:3000");
});
