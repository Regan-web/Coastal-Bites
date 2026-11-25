const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const cookieParser = require('cookie-parser');
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.set("view engine" , "ejs");
app.use(express.static('.public'));


app.get('/',(req,res) => {
   res.render('home');
});

app.get('/login', (req,res) => {
    res.render('login');
});

app.get('/sign-up', (req,res) => {
    res.render('sign-up');
});

app.get('/users/dashboard', (req,res) => {
    res.render('user-dashboard');
});

app.get('/users/orders', (req,res) => {
    res.render('orders');
});

app.get('/admin/dashboard', (req,res) => {
    res.render('admin-dashboard');
});

app.get('/admin/orders', (req,res) => {
    res.render('admin-orders');
})

app.listen(process.env.PORT, (req,res) => {
    console.log(`Server is live on port ${process.env.PORT}`);
});