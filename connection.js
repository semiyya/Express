// import mongoose from "mongoose";
// export default async function connection() {
//     const db= await mongoose.connect('mongodb://127.0.0.1:27017/BACKENDEXPRESS')
//     console.log("database created")
//     return db
    
// }
import mongoose from "mongoose"

export default async function connection() {

    const db=await mongoose.connect('mongodb+srv://semiyyafavas98_db_user:xYtciTO1L6CF4on8@cluster0.ua1evje.mongodb.net/BACKENDEXPRESS')
    console.log("database created");
    
 
    return db
}
