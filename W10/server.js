const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static(__dirname)); // serve html

const file = "tasks.json";

let tasks = JSON.parse(fs.readFileSync(file));

// GET tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// ADD task
app.post("/tasks", (req, res) => {
    tasks.push(req.body.task);
    fs.writeFileSync(file, JSON.stringify(tasks));
    res.send("Added");
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
    tasks.splice(req.params.id, 1);
    fs.writeFileSync(file, JSON.stringify(tasks));
    res.send("Deleted");
});

// UPDATE task
app.put("/tasks/:id", (req, res) => {
    tasks[req.params.id] = req.body.task;
    fs.writeFileSync(file, JSON.stringify(tasks));
    res.send("Updated");
});

app.listen(3000, () => console.log("Server running on port http://localhost:3000"));