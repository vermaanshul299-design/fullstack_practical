const express = require("express");
const app = express();

// set EJS
app.set("view engine", "ejs");

// route
app.get("/", (req, res) => {
    const courses = ["Node.js", "MongoDB", "React", "Express"];
    res.render("index", { courses });
});

// start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});