const express = require('express');
const router = express.Router();
const pool = require('../database/db');
const bcrypt = require('bcrypt');

//signing in a new user 
router.post('/', async(req,res) => {
    try{
    const {name,email,phone,password,password2} = req.body;

    if(!email || !name || !phone || !password || !password2) {
       return res.status(403).json({
            success:false,
            message: 'All fields must be filled!'

        });
    }


    if(password !== password2) {
       return res.status(500).json({
            success:false,
            message:`Error, passwords do not match`});
    }
    
    if(password.length < 6) {
       return res.status(500).json({
            success:false,
            message:'Password should not be less than 6 characters'});

    }

     if(password2 < 6) {
       return res.status(500).json({
            success:false,
            message:'Password should not be less than 6 characters'});

    }
    

     const result = await pool.query('SELECT * FROM users WHERE email=$1',[email]);
    if(result.rows.length > 0) {
       return res.status(500).json({
            success:false,
            message : `Error this email has already been signed-up`});
    }

    //after all conditions have been met now we can sign in the user 
    const hashedPassword = await bcrypt.hash(password,10);
    console.log(hashedPassword);
    
    const newUser = await pool.query('INSERT INTO users(name,email,phone,password) VALUES($1, $2, $3, $4) RETURNING *', [name,email,phone,hashedPassword]);
    console.log(newUser);

    res.status(200).json({
        success:true,
        message:'The sign up was successful'
    });

    } catch (error) {
        console.log(error.message);
      return res.status(500).json({
        success:false,
        message:'Unexpected error occured'
      })

    }

});

module.exports = router;
