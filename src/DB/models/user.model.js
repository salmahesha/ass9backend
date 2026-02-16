import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: [true, "Email already exist"],
        required: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    age:{
        type:Number,
        min:[18 , "Age Must be at least 18"],
        max:[60 , "Age must be not exceed 60"]
    }
})
const userModel = mongoose.model("Users" , userSchema);

export default userModel;