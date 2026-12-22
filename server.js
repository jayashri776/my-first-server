const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.json({
         "message":"Hello! My server is working!"
    });
});

app.get("/about", (req, res) => {
    res.json({
        project: "My First Backend Server"
    });
});

app.get("/students", (req, res) => {
    res.json({
        students: ["Arun", "Priya", "Kumar"]
    });
});
app.get("/courses", (req,res)=> {
    res.json([
        "c++","Java","Python","Web Technology"
    ]);
});

app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});


app.listen(PORT, () => {
    console.log("Server is running on port 3000");
});