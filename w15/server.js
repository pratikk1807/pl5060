const express = require("express");
const fs = require("fs");

const app = express();

// serve static files (html, js)
app.use(express.static(__dirname));

// API route
app.get("/users", (req, res) => {

    let data = fs.readFileSync("data.json");

    res.json(JSON.parse(data));

});

// start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});