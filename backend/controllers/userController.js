import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";




export const loginUser = async (req, res) => {
    const {email, password} = req.body;
    try {
        const user = await userModel.findOne({email})
        if (!user) {
            return res.json({message: "User not found", success: false});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({message: "Invalid password", success: false});
        }

        const token = createToken(user._id);
        res.json({user, token, success: true, message: "Login successful"});

    } catch (error) {
        console.log(error);
        res.json({message: "An error occurred during login", success: false});
        
    }
}

const createToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET)
}

export const registerUser = async (req, res) => {
    const {name, password, email} = req.body;
    try {
       const exists = await userModel.findOne({email});
       if (exists) {
        return res.json({message: "User already exists", success: false});
       } 

       if (!validator.isEmail(email)) {
        return res.json({message: "Invalid email format", success: false});
       }

       if( password.length < 8) {
        return res.json({message: "Password must be at least 8 characters long", success: false});
       }

       const salt = await bcrypt.genSalt(10);
       const hashedPassword = await bcrypt.hash(password, salt);

       const newUser = new userModel({
        name:name,
        email:email,
        password: hashedPassword
       });

       const user = await newUser.save();
       const token = createToken(user._id);
       res.json({user, token, success: true, message: "User registered successfully"});


    } catch (error) {
        console.log(error);
        res.json({message: "An error occurred during registration", success: false}); 
    }
}