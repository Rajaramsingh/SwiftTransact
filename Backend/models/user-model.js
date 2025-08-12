const mongoose = require("mongoose");
const { trim, maxLength, minLength, lowercase } = require("zod");

const userSchema =  mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique: true,
        trim: true,
        lowercase: true,
        maxLength :30,
        minLength: 3
    },
    password : {
        type : String,
        required: true,
        trim: true,
        maxLength:50
    },
    firstname: {
        type : String,
        required: true,
        trim:  true,
        maxLength: 50


    },
    lastname: {
        type: String,
         required: true,
         trim: true,
        maxLength: 50


    }


})

const User = mongoose.model("User", userSchema);
module.exports =  User;
   
