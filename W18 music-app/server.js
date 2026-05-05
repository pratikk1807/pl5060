const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// 🔗 Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/music");

// 📄 Schema
const songSchema = new mongoose.Schema({
    Songname: String,
    Film: String,
    Music_director: String,
    Singer: String,
    Actor: String,
    Actress: String
});

const Song = mongoose.model("songdetails", songSchema);

// ==========================
// (c) Insert 5 Songs
// ==========================
app.get("/insert", async (req, res) => {
    await Song.insertMany([
        { Songname: "Tum Hi Ho", Film: "Aashiqui 2", Music_director: "Mithoon", Singer: "Arijit Singh" },
        { Songname: "Kesariya", Film: "Brahmastra", Music_director: "Pritam", Singer: "Arijit Singh" },
        { Songname: "Kal Ho Na Ho", Film: "KHNH", Music_director: "Shankar", Singer: "Sonu Nigam" },
        { Songname: "Channa Mereya", Film: "ADHM", Music_director: "Pritam", Singer: "Arijit Singh" },
        { Songname: "Zinda", Film: "Bhaag Milkha", Music_director: "Shankar", Singer: "Siddharth" }
    ]);
    res.send("5 Songs Inserted");
});

// ==========================
// (d) Count + Display All
// ==========================
app.get("/all", async (req, res) => {
    const data = await Song.find();
    const count = await Song.countDocuments();
    res.send({ totalSongs: count, data });
});

// ==========================
// (e) Songs by Music Director
// ==========================
app.get("/director/:name", async (req, res) => {
    const data = await Song.find({ Music_director: req.params.name });
    res.send(data);
});

// ==========================
// (f) Songs by Director + Singer
// ==========================
app.get("/director-singer/:dir/:singer", async (req, res) => {
    const data = await Song.find({
        Music_director: req.params.dir,
        Singer: req.params.singer
    });
    res.send(data);
});

// ==========================
// (g) Delete Song
// ==========================
app.get("/delete/:name", async (req, res) => {
    await Song.deleteOne({ Songname: req.params.name });
    res.send("Song Deleted");
});

// ==========================
// (h) Add New Favourite Song
// ==========================
app.get("/add", async (req, res) => {
    await Song.create({
        Songname: "Apna Bana Le",
        Film: "Bhediya",
        Music_director: "Sachin-Jigar",
        Singer: "Arijit Singh"
    });
    res.send("New Song Added");
});

// ==========================
// (i) Songs by Singer + Film
// ==========================
app.get("/singer-film/:singer/:film", async (req, res) => {
    const data = await Song.find({
        Singer: req.params.singer,
        Film: req.params.film
    });
    res.send(data);
});

// ==========================
// (j) Update Actor & Actress
// ==========================
app.get("/update/:name", async (req, res) => {
    await Song.updateOne(
        { Songname: req.params.name },
        { $set: { Actor: "Ranbir Kapoor", Actress: "Alia Bhatt" } }
    );
    res.send("Updated Actor & Actress");
});

// ==========================
// (k) Display Table
// ==========================
app.get("/table", async (req, res) => {
    const data = await Song.find();

    let table = `
    <table border="1">
    <tr>
    <th>Song</th><th>Film</th><th>Director</th><th>Singer</th><th>Actor</th><th>Actress</th>
    </tr>`;

    data.forEach(s => {
        table += `
        <tr>
        <td>${s.Songname}</td>
        <td>${s.Film}</td>
        <td>${s.Music_director}</td>
        <td>${s.Singer}</td>
        <td>${s.Actor || ""}</td>
        <td>${s.Actress || ""}</td>
        </tr>`;
    });

    table += "</table>";
    res.send(table);
});

// ==========================
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
