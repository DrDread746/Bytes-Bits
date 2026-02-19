const mongoose = require('mongoose');
const Post = require('./Post');
const User = require('./User');
const Schema = mongoose.Schema;

const CollectionsSchema = new Schema({
    name : {
        type : String,
        required : true
    }, 
    posts : [
        {
            type : Schema.Types.ObjectId,
            ref : 'Post'
        }
    ],
    user : {
        type : Schema.Types.ObjectId,
        ref : 'User',
        required : true
    }
} , {timestamps : true});

CollectionsSchema.index({name : 1 , user : 1} , {unique : true}); //having unique naming for each user

module.exports = mongoose.model('Collections' , CollectionsSchema);