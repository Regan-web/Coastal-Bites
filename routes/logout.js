const express = require('express');
const router = express.Router();


router.post('/', async (req,res) => {
   res.clearCookie('accessToken', {
     httpOnly:true,
    sameSite:'lax', // 'strict' in local development
    secure:false, //true in deployment 
    path: '/',
   });


   res.clearCookie('refreshToken',{
    httpOnly:true,
    sameSite:'lax', // 'strict' in local development
    secure:false, //true in deployment 
    path: '/',
   });

   return res.status(200).json({
    success:true,
    message:'Logout successful',
    redirect:'/login'
   })
});

module.exports = router;