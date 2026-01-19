// import mongoose from "mongoose";
// import {type} from "os";

// const userschema= new mongoose.Schema({
//     name:{type:String},
//     phone:{type:Number},
//     image:{type:String},
//     user_id:{type:String}
// })
// export default mongoose.models.datas||mongoose.model('datas',userschema)//datas is the collection name.
import mongoose from 'mongoose'

const userschema = new mongoose.Schema({
    name: { type: String },
    phone: { type: Number },
    image: { type: String },
    user_id: {type:String}
})

export default mongoose.models.datas || mongoose.model('datas', userschema)

