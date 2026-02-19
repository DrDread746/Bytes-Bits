const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');
const bcrypt = require('bcrypt'); //used to encrypt the passwords so that we can store them to the database
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const jwtSecret = process.env.JWT_SECRET;

const mainLayout = '../views/layouts/main';
const adminLayout = '../views/layouts/admin'; //this is the layout that needs to be use for these pahes


//guard or authentication when the cookie expires or is deleted
//we can use this for any route that require authentication

// const authMiddleware = (req , res , next) => {
//     const token = req.cookies.token;

//     if(!token){
//         return res.status(401).json({message : 'Unauthorized'});
//     }

//     try{
//         const decoded = jwt.verify(token , jwtSecret); 
//         req.userId = decoded.userId;
//         next();
//     }catch(err){
//         return res.stauts(401).json({message : 'Unauthorized'});
//     }
// }

//basic page
router.get('/' , async (req,res) => {
    try{
        res.render('admin/login' , {layout : adminLayout}); 
    }catch(err){
        console.log(err);
    }
});




//login post req //ie the req when the user already is exsisting in the Db
router.post('/admin' , async (req,res) => {
    try{
        const {username , password } = req.body;
        // console.log(req.body);
        const user = await User.findOne({username : username}); 

        if(!user){
            return res.json({message : 'Invalid Credentials'});
        }

        const isPasswordValid = await bcrypt.compare(password , user.password);

        if(!isPasswordValid){
            return res.json({message : 'Invalid Credentials'});
        }

        const token = jwt.sign({userID : user._id} , jwtSecret);
        res.cookie('token' , token , {httpOnly : true});

        res.redirect('/mainPage');

        // res.redirect('/admin'); 
    }catch(err){
        console.log(err);
    }
})

//register get

router.get('/register' , async (req,res) =>{
    try{
        res.render('admin/register' , {layout : adminLayout});
    }catch(err){
        console.log(err);
    }
})



//register post

router.post('/register' , async (req,res) =>{
    try{
        const {username , password} = req.body;
        const HashPassword = await bcrypt.hash(password,10); //encrypted password

        try{
            const user = await User.create({username:username,password:HashPassword});
            res.json({message:'user successfully created' , user});
        }catch(err){
            if(err.code === 11000){ //11000 is usually the error code for duplicate usename
                res.status(409).json({message:'user already in use'});
                return;
                // res.render('errorpage');
            }
            res.status(500).json({message:'inernal server error'});
            return;
        }

    }catch(err){
        console.log(err);
    }
})

//dashboard page

router.get('/dashboard' , auth ,  async (req,res) =>{
    // res.render('admin/dashboard' , {layout : mainLayout});
    try{
        const data = await Post.find({createdBy : req.userId});
        res.render('admin/dashboard' , {data});
    }catch(err){
        console.log(err);
    }
});


//get route for creating a post 

router.get('/add-post' , auth , async (req,res) => {
    try{
        const data = await Post.find(); //all the available post
        res.render('admin/add-post' , {data , layout : mainLayout});
    }catch(err){
        console.log(err);
    }
});


//post route for adding new blogs

router.post('/add-post' , auth , async (req,res) =>{
    try{
        const title = req.body.title;
        const content = req.body.body;
        const newBlog = new Post({
            title : title,
            body : content,
            createdBy : req.userId
        });
        // console.log(newBlog);
        Post.create(newBlog);
        res.redirect('/dashboard');
    }catch(err){
        console.log(err);
    }
})


//get route for the edit blogs
router.get('/edit-post/:id' , async (req,res) => {
    try{
        const PostId = req.params.id;
        const data = await Post.findById(PostId);

        res.render('admin/edit-post' , {data , layout : mainLayout});
    }catch(err){
        console.log(err);
    }
})


//update of the blogs
router.put('/edit-post/:id' , auth , async (req,res) => {
    try{
        const postId = req.params.id;
        await Post.findByIdAndUpdate(postId , {
            title : req.body.title , 
            body : req.body.body , 
            updatedAt : Date.now()
        });

        res.redirect(`/post/${postId}`);
    }catch(err){
        console.log(err);
    }
})


//deleting the posts
router.delete('/delete-post/:id' , auth , async (req,res) => {
    try{
        await Post.deleteOne({ _id : req.params.id });
        res.redirect('/dashboard');
    }catch(err){
        console.log(err);
    }
})

module.exports = router;