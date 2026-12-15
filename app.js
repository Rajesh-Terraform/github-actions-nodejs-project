const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("<h1>Hello Rajesh! Node.js application is running successfully!</h1>");
});

app.get("/health", (req, res) => {
    res.json({
        status: "UP"
    }); 
});

if (require.main === module) {
    app.listen(3000, "0.0.0.0", () => {
        console.log("Node.js application running on port 3000");
    });
}

module.exports = app;