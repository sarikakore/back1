const mongoose=require('mongoose')
let categorySchema=new mongoose.Schema({
    name:{
        type:String,
        unique:true,
        required:true
    },
    slug:{
        type:String,
        lowercase:true
    }
},{timestamps:true})
module.exports=mongoose.model("category",categorySchema)