const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const cookieParser = require('cookie-parser');
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.set("view engine" , "ejs");
app.use(express.static('public'));
const pool= require('./database/db.js');
const signUpRouter = require('./routes/sign-up.js');
const authRouter = require('./routes/auth.js');
const refreshAccessToken = require('./routes/refresh-access-Token');
const verifyToken = require('./middleware/verifyToken.js');
const refreshToken = require('./routes/refreshToken.js');
const orderRouter = require('./routes/ussd.js')




app.get('/',async (req,res) => {
    try{
  const response = await pool.query('SELECT * FROM orders');
  console.log('connection successful');
   res.render('home');

    }catch(error) {
console.log(error);
    }
});



app.get('/sign-up', (req,res) => {
    res.render('sign-up');
});


app.use('/coastal-bites/sign-up',signUpRouter);
app.use('/coastal-bites/login',authRouter);
app.use('/ussd' , orderRouter);


app.get('/login', (req,res) => {
    res.render('login');
});


app.get('/users/dashboard', (req,res) => {
    res.render('user-dashboard');
});

app.use('/coastal-bites/refreshAccessToken',refreshAccessToken);//to create a new access token after the user logs in


app.get('/users/orders', (req,res) => {
    res.render('orders');
});

app.get('/admin/dashboard', (req,res) => {
    res.render('admin-dashboard');
});

app.get('/admin/orders', (req,res) => {
    res.render('admin-orders');
});

app.get('/customer/orders' , async (req,res) => {
 try{
     const result = await pool.query('SELECT * FROM orders');
     return res.status(200).json(result.rows);
 }catch(error){
         res.status(500).send({error : 'Something went wrong , we are working on it'});
     console.log(error,error.message);
 }
});

app.listen(process.env.PORT, (req,res) => {
    console.log(`Server is live on port ${process.env.PORT}`);
});