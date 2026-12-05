
const express = require('express');
const path = require('path');
const mysql = require('mysql');

const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MySQL Connection
const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "apartiment_rental"
});

conn.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
        return;
    }

    console.log("MySQL Connected Successfully!");
});

// GET PEOPLE PAGE
app.get("/peaple", (req, res) => {
    res.sendFile(path.join(__dirname, "peaple.html"));
});

// INSERT DATA
app.post("/process1", (req, res) => {

    const sql = "INSERT INTO users VALUES (null, ?, ?, ?)";

    const user = req.body.txt1;
    const pass = req.body.txt2;
    const p_no = req.body.txt3;

    conn.query(sql, [user, pass, p_no], (err, result) => {

        if (err) {
            return res.send(`Error is ${err.message}`);
        }

        res.send(
            result.affectedRows == 1
                ? "Data inserted successfully"
                : "Data insertion failed"
        );

    });

});

// LOAD DATA
app.get("/loadData", (req, res) => {

    const sql = "SELECT * FROM users";

    conn.query(sql, (err, result) => {

        if (err) {
            return res.json({ msg: `Error is ${err.message}` });
        }

        res.json(result);

    });

});

// POST METHOD
app.post("/process", (req, res) => {

    const Name = req.body.txt1;
    const Tell = req.body.txt2;
    const sex = req.body.sex;
    const notion = req.body.notio;

    if (sex === "male") {

        res.send(`
            Hello <br>
            Sir: ${Name} <br>
            I saw your notion <br>
            ${notion}<br>
            I will call you ${Tell}
        `);

    }

    else if (sex === "female") {

        res.send(`
            Hello <br>
            Madam: ${Name} <br>
            I saw your notion <br>
            ${notion}<br>
            I will call you ${Tell}
        `);

    }

    else {

        res.send("Please select your sex.");

    }

});

// GET METHOD 1
app.get("/mypage", (req, res) => {

    res.send(`<h2>Hello my name is Muxidin</h2>`);

});

// GET METHOD 2
app.get("/page2", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});

// GET METHOD 3
app.get("/process", (req, res) => {

    const Name = req.query.txt1;
    const Tell = req.query.txt2;

    res.send(`
        <h2>Hello my name is ${Name}</h2>
        <p>I will call you at ${Tell}</p>
    `);

});

// START SERVER
app.listen(5000, () => {

    console.log("Server running at http://localhost:5000");

});
