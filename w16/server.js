const express = require("express");
const app = express();

// serve static files from public folder
app.use(express.static("public"));

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});