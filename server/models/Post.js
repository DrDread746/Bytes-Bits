const mongoose = require('mongoose');

const Schema = mongoose.Schema;
// const PostSchema = new Schema({
//     title : {
//         type : String,
//         required: true
//     },
//     body : {
//         type : String,
//         required :true
//     },
//     createdAt : {
//         type : Date,
//         default : Date.now
//     },
//     updatedAt : {
//         type : Date,
//         default : Date.now
//     }
// } , {timestamps : true});

const PostSchema = new Schema({
    title : {
        type : String , 
        required : true
    },
    body : {
        type : String , 
        required : true
    },
    likes : {
        type : Number,
        default : 0
    },
    createdBy : {
        type : Schema.Types.ObjectId , 
        ref : 'User' ,
        required : true ,
    }
} , {timestamps : true});  //timestamps handles the created at and updated at automatically

module.exports = mongoose.model('Post' , PostSchema);