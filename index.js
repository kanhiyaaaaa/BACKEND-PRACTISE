const express = require("express");
const app = express();
const path = require("path");

const port = 8000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/hello", (req, res) => {
    res.send("Hello");
});
app.get("/ig/:username", (req, res) => {
    let { username } = req.params;
    res.render("instagram", { username });
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});