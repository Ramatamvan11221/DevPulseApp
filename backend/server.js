const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Koneksi Database MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_devpulse'
});

// Endpoint LOGIN (Custom API)
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';

    db.query(sql, [email, password], (err, results) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Database Error' });
        }
        
        if (results.length > 0) {
            res.json({ success: true, message: 'Welcome Back, Developer!' });
        } else {
            res.status(401).json({ success: false, message: 'Email atau Password Dev Salah!' });
        }
    });
});

// DIPERBARUI: Menambahkan '0.0.0.0' agar bisa diakses oleh HP/perangkat lain dalam Wi-Fi yang sama
app.listen(3000, '0.0.0.0', () => console.log('Server DevPulse berjalan di http://0.0.0.0:3000'));