const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
const path = require('path');

// Load .env from Demo03 folder
dotenv.config({
    path: path.join(__dirname, '.env')
});
const db =  mysql.createConnection({
    host : process.env.DB_HOST,
    port : process.env.DB_PORT || 3306,
    user : process.env.DB_USER,
    password : process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true

}
)

async function getAllUsers() {
    try {
        const connection = await db;

        const [rows] = await connection.execute(
            "SELECT * FROM users"
        );

        console.table(rows);
    }
    catch (err) {
        console.log("ERROR:", err);
    }
}

async function main() {
    try {
        console.log("main begins!");

        await getAllUsers();
    }
    finally {
        const connection = await db;
        await connection.end();

        console.log("main goodbye!");
    }
}


async function insertuser() {
    try {
        const connection = await db;

        const [result] = await connection.execute(
            `INSERT INTO users
            (id, name, passwd, email, mobile, birth, address, role)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                6,
                'Sanskar',
                'asanskar@123',
                'sanskar@gmail.com',
                '9876500011',
                '2006-01-15',
                'Pune, Maharashtra, India',
                'ADMIN'
            ]
        );

        console.log("User inserted successfully!");
        console.log("Affected Rows:", result.affectedRows);
        console.log("Inserted ID:", result.insertId);

    }
    catch (err) {
        console.log("ERROR:", err);
    }
}


insertuser();
getAllUsers();
