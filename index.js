const dotenv = require('dotenv');

dotenv.config();
const cors = require('cors');
const express = require('express');
const morgan = require('morgan');
const app = express();
const mongoose = require('mongoose');

app.use(morgan('dev'))
app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Hello check check");
});

app.listen(process.env.PORT, () => {
  console.log(`The express app is ready! at http://localhost:${process.env.PORT}`);
});

