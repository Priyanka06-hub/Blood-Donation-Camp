const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 5001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '2003@priyanka', // Replace with your MySQL root password
    database: 'blood_donat'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL');
});

// Routes
app.post('/looking-for-blood', (req, res) => {
    const { name, blood_type, contact_info } = req.body;
    const sql = 'INSERT INTO blood_requests (name, blood_type, contact_info) VALUES (?, ?, ?)';
    db.query(sql, [name, blood_type, contact_info], (err, result) => {
        if (err) {
            console.error('Error inserting blood request:', err);
            res.status(500).send('Error submitting blood request');
            return;
        }
        res.send('Blood request submitted successfully!');
    });
});

app.post('/want-to-donate-blood', (req, res) => {
    const { name, blood_type, contact_info } = req.body;
    const sql = 'INSERT INTO blood_donations (name, blood_type, contact_info) VALUES (?, ?, ?)';
    db.query(sql, [name, blood_type, contact_info], (err, result) => {
        if (err) {
            console.error('Error inserting blood donation:', err);
            res.status(500).send('Error submitting blood donation');
            return;
        }
        res.send('Blood donation submitted successfully!');
    });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM users WHERE username = ? AND password = ?';
    db.query(sql, [username, password], (err, results) => {
        if (err) {
            console.error('Error during login:', err);
            res.status(500).send('Login error');
            return;
        }
        if (results.length > 0) {
            res.send('Login successful!');
        } else {
            res.send('Invalid credentials!');
        }
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
