const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  password: "abcd@123",
  host: "localhost",
  port: 5432,
  database: "store_rating_db"
});

module.exports = pool;