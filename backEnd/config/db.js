import mongoose from "mongoose";
// const URI="mongodb+srv://1234jamsheeraep_db_user:kDozVZfafAoC61rC@reactusermanagement.yycoofv.mongodb.net/?appName=ReactUsermanagement"
// const URI = "mongodb+srv://1234jamsheeraep_db_user:kDozVZfafAoC61rC@reactusermanagement.yycoofv.mongodb.net/ReactUserManagement?retryWrites=true&w=majority&appName=ReactUsermanagement";
const URI="mongodb://localhost:27017/reactUserDB"

const connectDb=async ()=>{
    try{
        await mongoose.connect(URI)
        console.log('database connected')
        console.log("MONGO_URI:", process.env.MONGO_URI);

    }catch(err){
        console.log('error in connecting db',err)
    }
}
export default connectDb;