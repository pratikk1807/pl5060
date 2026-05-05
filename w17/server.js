const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.static(__dirname));

app.get("/users",(req,res)=>{
    let data = fs.readFileSync("employee.json");
    res.json(JSON.parse(data));


});

app.listen(3000,()=>{
    console.log("server is running on http://localhost:3000");
});