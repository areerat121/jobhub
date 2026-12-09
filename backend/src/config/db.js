const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'jobhub_user',
  password: process.env.DB_PASSWORD || 'jobhub_pass123',
  database: process.env.DB_NAME || 'rproduct_db',
  charset: 'utf8mb4',
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;