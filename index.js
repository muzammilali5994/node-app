const express = require("express");
const app = express();
const port = 3000;

const router = require("./router");

app.use("/", router);

app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

app.listen(port)
