const express = require('express');
const router = express.Router();
const pool = require('../database/db');
const bcrpt = require('bcrypt');

router.post('/', async (req, res) => {

try {


 //dial the USSD Code
 let response;
 
 
 const {text} = req.body;

 if(text === '') {
    response += `
    CON Welcome to Coastal-Bites
    1.Order a meal 
    2.Track your order
    3.About Coastal-Bites
    `

    res.status(200).send(response);

 } else if(text === '1'){
    response += `
    CON To order a meal, please enter your password to sign in
       only registered users from coastal-bites.com can sign in`
       
    res.status(200).send(response);


 } //extracting the passoword to sign in the user
 else if(text.startsWith('1*')){
    //check whether the phone number is registered in the database
    const {phoneNumber} = req.body;
    const password = text.split('*').pop();//this splits text and then selects password which is the last index of the array

    const user = await pool.query('SELECT * FROM users WHERE phone =$1', [phoneNumber]);

    //checking if the phoneNo is valid
    if(user.rows.length === 0){
        response += `
        END This number ${phoneNumber} is not registered on Coastal-Bites
        `
        return res.status(401).send(response);
    }

   //phone no is valid 
   const isMatch = await bcrpt.compare(password, user.rows[0].password);

   //checking if the passwords match
   //if the password is incorrect
   if(!isMatch){
    response += `
    END Invalid phone number or password
    `

    return res.status(401).send(response);
   }
   
//the password was correct
   response += `
    CON What would you like to have today
    1.Mutton Biryani    Ksh 500
    2.Grilled Fish      Ksh 600
    3.Nyama Choma       Ksh 500
    4.Beef Pilau        Ksh 350
    5.Chicken Biryani   Ksh 400
    6.Chips Masala      Ksh 450
   `
   res.status(200).send(response);

 } else if (text === '1*password*1'){
    //extracting the meal from the request

    const mealName = 'Mutton Biryani'
    const mealPrice = 500

    //inserting the order to the orders table
    const orderedMeal = await pool.query('INSERT INTO orders(name,total,channel)VALUES ($1, $2, $3) RETURNING name', [mealName , mealPrice , 'ussd']);

    response += `
     END Your order ${orderedMeal.rows[0].name} has been received
     A confirmation SMS will sent to you shortly
    
    `

    return res.status(200).send(response);

 }  else if (text === '1*password*2') {
    const mealName ='Grilled Fish'
    const mealPrice = 600

    //INSERTING THE ORDER TO THE DATABASE
    const orderedMeal = await pool.query('INSERT INTO orders(name,total, channel) VALUES ($1, $2 , $3) RETURNING name' , [mealName , mealPrice , 'ussd']);

    
    response += `
     END Your order ${orderedMeal.rows[0].name} has been received.
     A confirmation SMS will sent to you shortly
    `

    return res.status(200).send(response);

 }  else if (text === '1*password*3') {

      //extracting the meal from the request

    const mealName = 'Nyama Choma'
    const mealPrice = 500

    //inserting the order to the orders table
    const orderedMeal = await pool.query('INSERT INTO orders(name,total,channel)VALUES ($1, $2, $3) RETURNING name', [mealName , mealPrice , 'ussd']);

    response += `
     END Your order ${orderedMeal.rows[0].name} has been received
     A confirmation SMS will sent to you shortly
    
    `

    return res.status(200).send(response);
 } else if (text === '1*password*4'){
     //extracting the meal from the request

    const mealName = 'Beef Pilau'
    const mealPrice = 350

    //inserting the order to the orders table
    const orderedMeal = await pool.query('INSERT INTO orders(name,total,channel)VALUES ($1, $2, $3) RETURNING name', [mealName , mealPrice , 'ussd']);

    response += `
     END Your order ${orderedMeal.rows[0].name} has been received
     A confirmation SMS will sent to you shortly
    
    `

    return res.status(200).send(response);
 } else if( text === '1*password*5'){
     //extracting the meal from the request

    const mealName = 'Chicken Biryani'
    const mealPrice = 400

    //inserting the order to the orders table
    const orderedMeal = await pool.query('INSERT INTO orders(name,total,channel)VALUES ($1, $2, $3) RETURNING name', [mealName , mealPrice , 'ussd']);

    response += `
     END Your order ${orderedMeal.rows[0].name} has been received
     A confirmation SMS will sent to you shortly
    
    `

    return res.status(200).send(response);
 } else if (text === '1*password*6'){
     //extracting the meal from the request

    const mealName = 'Chips Masala'
    const mealPrice = 450

    //inserting the order to the orders table
    const orderedMeal = await pool.query('INSERT INTO orders(name,total,channel)VALUES ($1, $2, $3) RETURNING name', [mealName , mealPrice , 'ussd']);

    response += `
     END Your order ${orderedMeal.rows[0].name} has been received
     A confirmation SMS will sent to you shortly
    
    `

    return res.status(200).send(response);
 } } catch (error) {
    console.log(error.stack);
    response += `
     END Unexpected error occured 
    `

    return res.status(403).send(express.response);
 }
});

module.exports = router;