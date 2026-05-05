const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/song")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const songschema = new mongoose.Schema({
    Songname: String,
    Film: String,
    Music_director: String,
    singer: String,
    Actor: String,
    Actress: String
});

const Songs = mongoose.model("Songs",songschema);

app.get("/insert",async(req,res)=>{
     await Songs.insertMany([
        { Songname: "Kesariya", Film: "Brahmastra", Music_director: "Pritam", singer: "Arijit Singh" },
        { Songname: "Tum Hi Ho", Film: "Aashiqui 2", Music_director: "Mithoon", singer: "Arijit Singh" },
        { Songname: "Kal Ho Na Ho", Film: "KHNH", Music_director: "Shankar", singer: "Sonu Nigam" },
        { Songname: "Malang", Film: "Dhoom 3", Music_director: "Pritam", singer: "Arijit Singh" },
        { Songname: "Ghungroo", Film: "War", Music_director: "Vishal", singer: "Arijit Singh" }
     ]);
     res.send("5 songs added");
});

app.get("/all",async(req,res)=>{
    let data = await Songs.find();
    let count = await Songs.countDocuments();

    res.send(`<h2>total songs are : ${count}</h2>` + JSON.stringify(data));

});

app.get("/director/:name",async(req,res)=>{
    let data =await Songs.find({Songname:req.params.name},{Songname:1,_id:0});
    res.json(data);
})

// ================= f) SONGS BY DIRECTOR + SINGER =================
app.get("/director-singer", async (req, res) => {
    const { director, singer } = req.query;

    const data = await Song.find({
        Music_director: director,
        singer: singer
    });

    res.json(data);
});


// ================= g) DELETE SONG =================
app.get("/delete/:song", async (req, res) => {
    await Songs.deleteOne({ Songname: req.params.song });
    res.send("Song Deleted");
});


// ================= h) ADD NEW SONG =================
app.post("/add", async (req, res) => {
    const song = new Songs(req.body);
    await song.save();
    res.send("New Song Added");
});


// ================= i) SONG BY SINGER + FILM =================
app.get("/singer-film", async (req, res) => {
    const { singer, film } = req.query;

    const data = await Songs.find({
        singer: singer,
        Film: film
    });

    res.json(data);
});


// ================= j) UPDATE ADD ACTOR/ACTRESS =================
app.get("/update/:song", async (req, res) => {
    await Songs.updateOne(
        { Songname: req.params.song },
        { Actor: "Ranbir Kapoor", Actress: "Alia Bhatt" }
    );

    res.send("Actor & Actress Added");
});


// ================= k) TABLE FORMAT =================
app.get("/table", async (req, res) => {
    const data = await Songs.find();

    let html = `
    <table border="1">
    <tr>
        <th>Song</th><th>Film</th><th>Director</th>
        <th>Singer</th><th>Actor</th><th>Actress</th>
    </tr>`;

    data.forEach(s => {
        html += `
        <tr>
            <td>${s.Songname}</td>
            <td>${s.Film}</td>
            <td>${s.Music_director}</td>
            <td>${s.singer}</td>
            <td>${s.Actor || ""}</td>
            <td>${s.Actress || ""}</td>
        </tr>`;
    });

    html += "</table>";

    res.send(html);
});


// start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

