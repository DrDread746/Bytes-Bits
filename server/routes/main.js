const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const user = require('../models/User');
const Collections = require('../models/collections');
const auth = require('../middleware/auth');
//no pagenation below

// router.get('' , async (req,res) => {
//     try{
//         const data = await Post.find();
//         res.render('index' , {data});
//     }catch(error){
//         console.log(error);
//     }
// });

//pagenation code
router.get('/mainpage' , auth ,   async (req,res) => {
    try{
        // const data = await Post.find();
        let perpage = 8;
        let page = parseInt(req.query.page) || 1;
        const curruser = await user.findById(req.userId);
        const data = await Post.aggregate([ { $sort : { createdAt : -1} } ] )
        .skip(perpage * page - perpage)
        .limit(perpage)
        .exec();

        const count = await Post.countDocuments();
        const nextPage = parseInt(page) + 1;
        const hasNextPage = nextPage <= Math.ceil(count / perpage);

        res.render(
            'index' , 
            {
                data,
                curruser,
                current : page,
                nextPage : hasNextPage ? nextPage : null
        });
    }catch(error){
        console.log(error);
    }
});



router.get('/post/:id' , async (req,res) => {
    try{
        let slug = req.params.id;
        const data = await Post.findById({ _id : slug}).populate('createdBy' , 'username');

        res.render('posts' , { data});
    }catch(error){
        console.log(error);
    }
});


//searchBar
router.post('/search' , async(req,res) =>{
    try{
        let searchTerm = req.body.searchTerm;
        const removeSpecialChars = searchTerm.replace(/[^a-zA-Z0-9 ]/g, '');
        
        const data = await Post.find({
            $or : [
                { title : { $regex : new RegExp(removeSpecialChars , 'i')}},
                {body : { $regex : new RegExp(removeSpecialChars , 'i')}}
            ]
        });

        res.render('search' , {data});
    }catch(err){
        console.log(err);
    }
})




router.get('/about' , (req,res) =>{
    res.render('about');
})

router.get('/contact' , (req,res) =>{
    res.render('contact');
})
 

//we donot need this anymore as data has been loaded on the database

// function insertPostData (adminuser) {
//   Post.insertMany([
//     {
//       title: "Building APIs with Node.js",
//       body: "Learn how to use Node.js to build RESTful APIs using frameworks like Express.js",
//       createdBy : adminuser._id,
//     },
//     {
//       title: "Deployment of Node.js applications",
//       body: "Understand the different ways to deploy your Node.js applications, including on-premises, cloud, and container environments...",
//       createdBy : adminuser._id
//     },
//     {
//       title: "Authentication and Authorization in Node.js",
//       body: "Learn how to add authentication and authorization to your Node.js web applications using Passport.js or other authentication libraries.",
//       createdBy : adminuser._id
//     },
//     {
//       title: "Understand how to work with MongoDB and Mongoose",
//       body: "Understand how to work with MongoDB and Mongoose, an Object Data Modeling (ODM) library, in Node.js applications.",
//       createdBy : adminuser._id
//     },
//     {
//       title: "build real-time, event-driven applications in Node.js",
//       body: "Socket.io: Learn how to use Socket.io to build real-time, event-driven applications in Node.js.",
//       createdBy : adminuser._id
//     },
//     {
//       title: "Discover how to use Express.js",
//       body: "Discover how to use Express.js, a popular Node.js web framework, to build web applications.",
//       createdBy : adminuser._id
//     },
//     {
//       title: "Asynchronous Programming with Node.js",
//       body: "Asynchronous Programming with Node.js: Explore the asynchronous nature of Node.js and how it allows for non-blocking I/O operations.",
//       createdBy : adminuser._id
//     },
//     {
//       title: "Learn the basics of Node.js and its architecture",
//       body: "Learn the basics of Node.js and its architecture, how it works, and why it is popular among developers.",
//       createdBy : adminuser._id
//     },
//     {
//       title: "NodeJs Limiting Network Traffic",
//       body: "Learn how to limit netowrk traffic.",
//       createdBy : adminuser._id
//     },
//     {
//       title: "Learn Morgan - HTTP Request logger for NodeJs",
//       body: "Learn Morgan.",
//       createdBy : adminuser._id
//     },
//   ])
// }

// async function insertCollectionData (curruser){
//     try{
//         const posts = await Post.find({createdBy : curruser._id}).select('_id');
//         const postIds = posts.map(post => post._id);

//         const Addcollection = await Collections.create({
//             name : "Favourites" , 
//             posts : postIds, 
//             user : curruser._id
//         });

//         console.log("Collection has been added" , Addcollection);
//     }catch(err){
//         console.log(err);
//     }
// }

// const d = async() => {
//     const curruser = await user.findOne({username : "admin@123"});
//     await insertCollectionData(curruser);
// }


// const d = async() => {
//     const adminuser = await user.findOne({username : "admin@123"});
//     insertPostData(adminuser);
// }
// d();
// insertPostData();

module.exports = router;