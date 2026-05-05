const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/std")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const studentSchema = new mongoose.Schema({
    Name: String,
    Roll_No: Number,
    WAD_Marks: Number,
    CC_Marks: Number,
    DSBDA_Marks: Number,
    CNS_Marks: Number,
    AI_marks: Number
});

const Student = mongoose.model("studentmarks", studentSchema);

app.get("/insert",async(req,res)=>{
    await Student.insertMany([
        { Name: "ABC", Roll_No: 111, WAD_Marks: 25, CC_Marks: 25, DSBDA_Marks: 25, CNS_Marks: 25, AI_marks: 25 },
        { Name: "XYZ", Roll_No: 112, WAD_Marks: 30, CC_Marks: 22, DSBDA_Marks: 28, CNS_Marks: 26, AI_marks: 27 },
        { Name: "PQR", Roll_No: 113, WAD_Marks: 18, CC_Marks: 19, DSBDA_Marks: 21, CNS_Marks: 20, AI_marks: 22 }
    ]);

    res.send("Inserted");
});

app.get("/all",async(req,res)=>{
    let data = await Student.find();
    let count = await Student.countDocuments();

    res.send(`<h2>Total Count: ${count} and list</h2>` + JSON.stringify(data) );
});

app.get("/dsbda",async(req,res)=>{
    let data = await Student.find({DSBDA_Marks:{ $gt : 25}},{Name:1,_id:0});
    res.json(data);
});

app.get("/update/:name",async(req,res)=>{
    await Student.updateMany(
        {Name:req.params.name},
        { $inc: { WAD_Marks: 10, CC_Marks: 10, DSBDA_Marks: 10, CNS_Marks: 10, AI_marks: 10 } }
    );

    res.send("updated");
});

// ================= g ALL SUBJECTS > 25 =================
app.get("/above25", async (req, res) => {
    const data = await Student.find({
        WAD_Marks: { $gt: 25 },
        CC_Marks: { $gt: 25 },
        DSBDA_Marks: { $gt: 25 },
        CNS_Marks: { $gt: 25 },
        AI_marks: { $gt: 25 }
    }, { Name: 1, _id: 0 });

    res.json(data);
});

// ================= h LESS THAN 40 (CNS & AI assumed Maths/Science) =================
app.get("/below40", async (req, res) => {
    const data = await Student.find({
        CNS_Marks: { $lt: 40 },
        AI_marks: { $lt: 40 }
    }, { Name: 1, _id: 0 });

    res.json(data);
});

app.get("/delete/:name", async (req, res) => {
    await Student.deleteOne({ Name: req.params.name });
    res.send("Student Deleted");
});

// ================= j TABLE FORMAT =================
app.get("/table", async (req, res) => {
    const data = await Student.find();

    let html = `
    <table border="1">
    <tr>
        <th>Name</th><th>Roll</th><th>WAD</th><th>DSBDA</th>
        <th>CNS</th><th>CC</th><th>AI</th>
    </tr>`;

    data.forEach(s => {
        html += `
        <tr>
            <td>${s.Name}</td>
            <td>${s.Roll_No}</td>
            <td>${s.WAD_Marks}</td>
            <td>${s.DSBDA_Marks}</td>
            <td>${s.CNS_Marks}</td>
            <td>${s.CC_Marks}</td>
            <td>${s.AI_marks}</td>
        </tr>`;
    });

    html += "</table>";

    res.send(html);
});


// start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});