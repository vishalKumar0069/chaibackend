require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.port;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twiter', (req, res)=> {
  res.send('Hello Twiter!');
} );

app.get('/login', (req,res) =>{
    res.send('<h1>Please Login at chain aur code</h1>')
});

app.get('/youtube', (req,res) =>{
    res.send('<h2>Welcome to youtube</h2>')
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});