const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const generateToken = require('../jwt');
const dotenv = require('dotenv').config();

router.post('/refreshtoken', async (req, res) => {
//extract the refreshToken 
const refreshToken = req.cookies.refreshToken;
try{

//check if the refreshToken exists
if(!refreshToken) {
    res.clearCookie('refreshToken', {
        httpOnly:true,
        sameSite:'lax', // 'strict' in local development
        secure:false, //true in deployment 
        path: '/',
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
    return redirect('/login');
}

//if the refreshToken exists , we verify it 
const decoded = jwt.verify(refreshToken , process.env.REFRESH_TOKEN_SECRET);


//we then create other tokens 
const tokens = generateToken(decoded);

//we send the new tokens to the browser 

//sending the access token to the browser
res.cookie('accessToken', tokens.accessToken, {
        httpOnly:true,
        sameSite:'lax', // 'strict' in local development
        secure:false, //true in deployment 
        path: '/',
        maxAge: 15 * 60 * 1000
});


//sending the refresh token to the browser
res.cookie('refreshToken',tokens.refreshToken, {
        httpOnly:true,
        sameSite:'lax', // 'strict' in local development
        secure:false, //true in deployment 
        path: '/',
        maxAge: 7 * 24 * 60 * 60 * 1000

});

return res.status(200).json({
    success: true,
    message:'Refresh successful'
});

}catch (error) {
console.log(error.message);

//clear the refreshToken
res.clearCookie('refreshToken' ,{
    httpOnly:true,
    sameSite:'lax', // 'strict' in local development
    secure:false, //true in deployment 
    path: '/'
});

return res.redirect('/login');
}
});

module.exports = router;