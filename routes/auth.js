const express = require('express');
const router = express.Router();
const pool = require('../database/db');
const bcrypt = require('bcrypt');
const generateToken = require('../jwt');


//route to login a user 
router.post('/', async(req,res) => {

 try{
  //extract the email and password
 const {email , password} = req.body;

//check whether the email is valid]
const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailRegex.test(email)){
  console.log(`Emai ${email} is not valid`);
  return res.status(403).json({
    success:false,
    message: 'Invalid email or password'
  });
}

//CHECKING WHETHER THE USER IS SIGNED UP
const user = await pool.query('SELECT * FROM users WHERE email =$1', [email]);

if(user.rowCount === 0) {
  console.log(`This email ${email} is not signed up`);
  return res.status(403).json({
    success:false,
    message: 'Invalid email or password'
  });
}


//comparing the passwrd using bcrypt to check whether it's correct
const isMatch = await bcrypt.compare(password , user.rows[0].password);

if(!isMatch){
  console.log(`The password by user ${email} is incorrect`);
  return res.status(403).json({
    success: false,
    message: 'Invalid email or password'
  });
}

//password is correct and the user has logged in
//so we create the jwts
const validUser = {
  id: user.rows[0].id,
  role: user.rows[0].role
}
const tokens = generateToken(validUser);

//extracting the access and refresh tokens
const accessToken = tokens.accessToken;
const refreshToken = tokens.refreshToken;

//creating the redirect variable to store the route each user will sent to according to the role they have in the 
let redirect;

if(validUser.role ==='customer'){
  redirect ='/users/dashboard';
} else if(validUser.role ==='admin'){
  redirect ='/admin/dashboard';
}


//sending the refresh token and access token to the browser through a cookie

res.cookie('accessToken' , accessToken,{
        httpOnly:true,
        sameSite:'lax', // 'strict' in local development
        secure:false, //true in deployment 
        path: '/',
        maxAge: 15 * 60 * 1000
});

res.cookie('refreshToken' , refreshToken,{
        httpOnly:true,
        sameSite:'lax', // 'strict' in local development
        secure:false, //true in deployment 
        path: '/',
        maxAge: 7 * 24 * 60 * 60 * 1000
});

//sending the access token to the front-end

return res.status(200).json({
  redirect,
  success: true,
  message: 'login successful',

})
} catch (error) {
    console.log(error.message);
    return res.status(400).json({
        success:false,
        message:'Unexpected error occured'
    });
}
});

module.exports = router;

