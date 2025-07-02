import mongoose from "mongoose";
const userSchema=mongoose.schema({
    _id:{type:String,required:true},
    username:{type:String,required:true},
    email:{type:String,required:true},
    image:{type:String,required:true},
    role:{type:String,enum:['user','hotelOwner'],default:'user'},
    recentSerachcities:[{type:String,required:true}],


},{timeStamps:true}
)

const User=mongoose.model('user',userSchema)

export default User