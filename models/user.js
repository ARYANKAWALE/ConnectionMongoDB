const {Schema, model} = require("mongoose");

const userScema = new Schema({
    name: {
        type:String,
        require:true,
        maxlength:50
    },
    age:{
        type:Number,
        require:true,
    },
    weight:{
        type:Number,
    },
    cretedAt:{
        type:Date,
        default:Date.now
    }
})

const UserModel = model("User", userScema);

module.exports = UserModel;
