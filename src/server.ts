import express, { Request, Response } from 'express' 
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")})


const app = express()
const port = 5000;

// DB Connection
const pool = new Pool({
  connectionString:  `${process.env.CONNECTION_STR}`
});

// this is a parser learn about it
app.use(express.json())
// app.use(express.urlencoded()); this is for form data used to parse form data from frontend to backend this will not work for json data this is only for form data and url encoded data. form data is used when we submit a form in html then the data is sent to the backend in url encoded format. so we need to use this middleware to parse the from data. parse meaning to convert the data into a format that we can use in our backend.


const initDB = async () => {
  await pool.query(
     `
     CREATE TABLE IF NOT EXISTS users (
     id SERIAL PRIMARY KEY,
     name VARCHAR(100) NOT NULL,
     email VARCHAR(200) UNIQUE NOT NULL,
     age INT,
     phone VARCHAR(15),
     address  TEXT,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
     )
     `
  );

  await pool.query(
    `
    CREATE TABLE IF NOT EXISTS todos(
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    due_date DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `
  );


};

initDB();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World next level dev!')
})

app.post("/", (req: Request, res: Response) => {
  console.log(req.body);

  res.status(201).json({
    success: true, 
    message: "Api is working"
  })
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


// the difference between postgress and mongodb is 