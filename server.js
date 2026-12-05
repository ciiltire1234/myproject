
const express = require('express');
const path = require('path');
const mysql = require('mysql');

const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Database connection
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

// Open people form
app.get("/peaple", (req, res) => {
    res.sendFile(path.join(__dirname, "peaple.html"));
});

// Insert user data
app.post("/process2", (req, res) => {

    const sql = "INSERT INTO users (user_name, pass, p_no) VALUES (?, ?, ?)";

    const user = req.body.txt1;
    const pass = req.body.txt2;
    const p_no = req.body.txt3;

    conn.query(sql, [user, pass, p_no], (err, result) => {

        if (err) {
            return res.send("Error is " + err.message);
        }

        res.send(
            result.affectedRows == 1
            ? "Data inserted successfully"
            : "Data insertion failed"
        );

    });
});

// Load users data
app.get("/loadData", (req, res) => {

    const sql = "SELECT * FROM users";

    conn.query(sql, (err, result) => {
        if (err) {
            return res.json({ msg: "Error is " + err.message });
        }

        res.json(result);
    });

});

// Process form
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

// My page
app.get("/mypage", (req, res) => {
    res.send("<h2>Hello my name is Muxidin</h2>");
});

// Page 2
app.get("/page2", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// GET process
app.get("/process", (req, res) => {

    const Name = req.query.txt1;
    const Tell = req.query.txt2;

    res.send(`
        <h2>Hello my name is ${Name}</h2>
        <p>I will call you at ${Tell}</p>
    `);

});

// Start server
app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});

