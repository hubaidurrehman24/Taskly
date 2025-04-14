const mongoose=require("mongooose");
const UserSchema= new mongoose.Schema(
    {
        name:{type:String,requied:true},
        email:{type:String,required:true,unique:true},
        password:{type:String,required:true},
        profileImageUrl:{type:String,default:null},
        role:{type:String,enum:["admin","member"],default:"member"},//Access Role-based
    },
    {timestamps:true}
);
module.exports=mongoose.model("User",UserSchema);