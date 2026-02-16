import userModel from "../../DB/models/user.model.js";
import bcrypt from "bcrypt";
import Cryptr from "cryptr";
import jwt from "jsonwebtoken";
import { conflictException, notFoundException } from "../../Common/response/response.js";
const cryptr = new Cryptr(process.env.CRYPTR_SECRET);
export async function signup(bodyData) {

    const hashPass = await bcrypt.hash(bodyData.password, 10);
    bodyData.password = hashPass;
    console.log(hashPass);

    const cryptPhone = cryptr.encrypt(bodyData.phone);

    bodyData.phone = cryptPhone;
    console.log(cryptPhone);

    const result = await userModel.create(bodyData);

    return result;
}
export async function login(bodyData) {
    

        const { email, password } = bodyData;

        const user = await userModel.findOne({ email });

        if (!user) {
            notFoundException("Invalid email or password")
        }
        
        const match = await bcrypt.compare(password, user.password);
        
        if (!match) {
            notFoundException("Invalid email or password")
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return {token}

    
}

export async function updateInformation(header , bodyData){
    console.log(header.token);
    let decode = await jwt.verify(header.token , process.env.JWT_SECRET);
    const userEmail = await  userModel.findOne({email:bodyData.email});
    if(userEmail){conflictException("Email already exist")}
    const user = await userModel.updateOne({_id:decode.userId} , {$set:bodyData});
    if(!user){notFoundException("User Not found")}
    return "user Updated";
}

export async function deleteUser(header){
    const decode = jwt.verify(header.token, process.env.JWT_SECRET);
    const user = await userModel.deleteOne({_id:decode.userId});
    if(user.deletedCount == 0){
        notFoundException("User not found")
    }
    

    return user;

}

export async function getUserById(header){
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const user = await userModel.findOne({_id:decodeToken.userId});
    console.log(user);
    return user;
}
