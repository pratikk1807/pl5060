const express = require("express");
const fs = require("fs");
const app = express();

//serve frontend
app.use(express.static(__dirname));

//app route
app.get("/users",(req,res)=>{
    let data = fs.readFileSync("data.json");
    res.send(JSON.parse(data));
});

app.listen(3000,()=>{
    console.log("server running on http://localhost:3000");
});


