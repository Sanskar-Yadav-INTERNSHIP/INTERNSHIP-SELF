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
            "SELECT * FROM users where id = 2"
        );

        console.table(rows);
    }
    catch (err) {
        console.log("ERROR:", err);
    }
}
getAllUsers();