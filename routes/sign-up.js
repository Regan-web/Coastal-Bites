const express = require('express');
const router = express.Router();
const pool = require('../database/db');
const bcrypt = require('bcrypt');

//signing in a new user 
router.post('/' , async (req,res) => {
  try{
const {name, email, phoneNumber, password, password2} = req.body;
//checking whether all the details have been provided
if (!name || !email || !phoneNumber || !password || !password2) {
  return res.status(403).json({
    success : false,
    message: 'Please fill in all fields'
  });
}

//checking whether the email is lower case and with no spaces 
if(email !== email.trim() || email !== email.toLowerCase()) {

 return res.status(403).json({
    success: false,
    message: 'Email must be in lower case and with no space'
  });
}


//checking whether it's a valid email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;//pattern string the email should follow

if(!emailRegex.test(email)) {
 return  res.status(403).json({
    success:false,
    message: 'Please provide a valid email'
  });
}



//checking whether the phoneNumber is valid
if(phoneNumber.length < 10 || phoneNumber.length > 13) {
  return res.status(403).json({
    success: false,
    message: 'Invalid phone number'
  })
}
//checking whether the password meets the minimum characters
if(password.length < 8) {
 return res.status(403).json({
    success:false,
    message: 'Password should atleast be 8 characters'
  });
}

//checking whether the two passwords match
if(password !== password2) {
 return res.status(403).json({
    success:false,
    message: 'Passwords do not match'
  });

}

//checking whether the email has already been registered
const signedUser = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
if(signedUser.rowCount > 0){
  return res.status(403).json({
    success:false,
    message: 'Email has already been used'
  });
}

//hashing the password using bcrpt
const hashedPassword = await bcrypt.hash(password , 12);

//form validation passed
const newUser = await pool.query('INSERT INTO users (name, email, phone,password) VALUES ($1 , $2 , $3, $4) RETURNING id, name ' , [name , email ,phoneNumber, hashedPassword]);

//checking whether the new user was successfully inserted into the database
if(newUser.rowCount === 1) {
  console.log(`Registration of user ${name} has been successful`);

 return res.status(201).json({
  success: true,
  message: 'Registration successful'
  });
} 

  } catch (error) {
   console.log(error.message);
   console.log(error.stack);
   
   return res.status(403).json({
    success: false,
    message: 'Unexpected error occured'
   });
  }
});

module.exports = router;
