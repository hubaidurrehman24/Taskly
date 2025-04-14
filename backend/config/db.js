const mongoose=require("mongoose");
//console.log("Mongo URI:", process.env.MONGO_URL);

const connectBD=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL,{})
        console.log("MongoDb connectd")
    }catch(err){
        console.log("Error  db connection",err);
            process.exit(1);
    }
};

module.exports=connectBD