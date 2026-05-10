const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'college_db'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting: ' + err.stack);
    return;
  }
  console.log('Connected to database.');

  const sql = "SELECT * FROM customers";

  connection.query(sql, (err, result) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      return;
    }

    console.log('\n--- Customers Records ---');
    console.log(result); 
    
    // console.table(result);

    connection.end();
  });
});