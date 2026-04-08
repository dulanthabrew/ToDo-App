const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
    process.exit(1);
  }
  console.log("Connected to MySQL server");

  // Initialize Database and Table
  const initQueries = [
    "CREATE DATABASE IF NOT EXISTS todo_app",
    "USE todo_app",
    `CREATE TABLE IF NOT EXISTS todos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
  ];

  function runInit(index = 0) {
    if (index >= initQueries.length) {
      console.log("Database initialization complete");
      return;
    }
    db.query(initQueries[index], (err) => {
      if (err) {
        console.error(`Initialization error at step ${index}:`, err.message);
        process.exit(1);
      }
      runInit(index + 1);
    });
  }

  runInit();
});

module.exports = db;
