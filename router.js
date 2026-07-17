const express = require('express');
const router = express.Router();

router.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
});

router.get('/',(req,res)=>{
    res.send('Hello World');
})

router.get('/about',(req,res)=>{
    res.send('About Page');
})

router.get('/contact',(req,res)=>{
    res.send('Contact Page');
})


module.exports = router;
