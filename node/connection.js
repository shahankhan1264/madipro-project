// const mysql = require("mysql2");
// const { connect } = require("node:http2");
// const con = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "shahan1264",
//   database: "rto",
// }); 

// Connection.Connection((err)=>{
//     if(err) throw err;
//     console.log("connected");
// });
import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

const con = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

con.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL");
  con.query("SELECT * FROM login",
  (err, result) => {
    if (err) throw err;
    console.log(result);
  });
});
