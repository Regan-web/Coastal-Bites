const jwt = require('jsonwebtoken');
const dotenv = require('dotenv').config();

const verifyToken = (req,res,next) => {
    const accessToken = req.cookies.accessToken;

    //check if the token exists , if it doesn't we logout the user 
    if(!accessToken){
    
    console.log('access token missing');

   return  res.redirect('/login');

    }

    //verify the accesstoken if it exists 
    try{
        const decoded = jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET);
     //any errors will be sent to catch

    //storing the users info in req.user so we can use them later
    //we created the user property inside the req object to have req.user
    //we can then access the users the payloads/details inside req.user
    req.user = decoded;

    
        next();

    }catch(error){
      //checking if the access token has expired , jwt.verify will throw that error by default
    if( error.name === 'TokenExpiredError'){
        return res.status(401).json({
            success: false,
            message: 'Access token has expired'
        });
    }



     //we clear any refresh token before logging the user out
     res.clearCookie('refreshToken' , {
        httpOnly:true,
        sameSite:'lax', // 'strict' in local development
        secure:false, //true in deployment 
        path: '/'
     });
     

     //logout the user 
     return res.redirect('/login');

    
    }
}

module.exports = verifyToken;