require('dotenv').config();
const sqlite3 = require('sqlite3').verbose();
const DBSOURCE = process.env.DB_SOURCE || "movies.db";

// inisiasi database baru
const db = new sqlite3.Database(DBSOURCE, (err) => { 
    if (err) {
        console.error(err.message);
        throw err;
    } else {
        console.log('Connected to the SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS movie (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL, 
            director TEXT NOT NULL,
            year INTEGER NOT NULL
        )`, (err) => {
            if (err) {
                console.log('Gagal membuat tabel movie', err.message);
            } else {
                db.get('SELECT COUNT(*) AS count FROM movie', (err, row) => {
                    if (err) {
                        console.error('Gagal mengambil jumlah data', err.message);
                    } else if (row.count === 0) {
                        console.log('Menambahkan data awal ke tabel movie');
                        const insert = 'INSERT INTO movie (title, director, year) VALUES (?,?,?)';
                        db.run(insert, ["Mencuri Raden Saleh", "Christopher Nolan", 2010]);
                        db.run(insert, ["Spiderman-3", "The Wachowskis", 1999]);
                        db.run(insert, ["Interstellar", "Christopher Nolan", 2014]);
                    }
                });
            }
        });
    }
});
module.exports = db;