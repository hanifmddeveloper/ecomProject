const User = require('../models/userSchema')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {verificationEmail, forgotPasswordEmail} = require('../utils/emailSender');

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

let registrationController = async (req,res)=>{
    let {fullName, email, password, confirmPassword, terms} = req.body

    if(!fullName || !email || !password || !confirmPassword || !terms ){
        return res.status(400).json({
            success: false,
            message: "Please Fill The All Fields"
        })
    }

    if(!emailRegex.test(email)){
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email"
        })
    }


    if(password !== confirmPassword){
        return res.status(400).json({
            success: false,
            message: "Password not match"
        })
    }

    let existingUser = await User.findOne({email: email})

    if(existingUser){
        return res.status(400).json({
            success: false,
            message: "Email already exists"
        })
    }

    const hash = bcrypt.hashSync(password, 10);

    const user = new User({
        fullName: fullName,
        email: email,
        password: hash,
        terms: terms
    })

    await user.save()


    let verificationToken = jwt.sign({
        _id: user._id,
        email: user.email,
        role: user.role
    },process.env.JWT_VERIFY_SECRET,{
        expiresIn: '7d'
    })

    verificationEmail(email,verificationToken)

    res.status(201).json({
        success: true,
        message: 'Registration Done'
    })
}

let loginController = async (req,res) => {
    let {email,password} = req.body

    if(!email || !password){
        return res.status(400).json({
            success: false,
            message: "Please Fill The All Fields"
        })
    }

     if(!emailRegex.test(email)){
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email"
        })
    }

    let existingUser = await User.findOne({email: email})

    if(!existingUser){
        return res.status(400).json({
            success: false,
            message: "Invalid Credential"
        })
    }

    let passCompare = bcrypt.compareSync(password, existingUser.password)

    if(passCompare){
        let accessToken = jwt.sign({
            _id: existingUser._id,
            email: existingUser.email,
            role: existingUser.role
        },process.env.JWT_VERIFY_SECRET,{
            expiresIn: '30d'
        })
        res.status(200).json({
            success: true,
            message: "Login Successful",
            data: {
                _id: existingUser._id,
                fullName: existingUser.fullName,
                email: existingUser.email,
                role: existingUser.role
            },
            accessToken: accessToken
        })
    }else{
        return res.status(400).json({
            success: false,
            message: "Invalid Credential"
        })
    }



}

let verifyEmailController = async (req,res) =>{
    let {token} = req.params

    try {
        var decoded = jwt.verify(token, process.env.JWT_VERIFY_SECRET);
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid or expired verification token"
        })
    }

    await User.findByIdAndUpdate(decoded._id, {isVarified: true})

    res.status(200).json({
        success: true,
        message: "Email Verified"
    })

}

let forgotPassword = async (req,res)=>{
    let {email} = req.body

    if(!email || !emailRegex.test(email)){
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email"
        })
    }

    let existingUser = await User.findOne({email: email})

    if(!existingUser){
        return res.status(400).json({
            success: false,
            message: "User Not Found"
        })
    }

    let resetPasswordToken = jwt.sign({
            _id: existingUser._id,
            email: existingUser.email,
        },process.env.JWT_VERIFY_SECRET,{
            expiresIn: '3d'
        })

    forgotPasswordEmail(email,resetPasswordToken)

    res.status(200).json({
        success: true,
        message: "Please check your email to reset your password"
    })

}

let resetPassword = async (req,res) => {
    let {token} = req.params
    let {newPassword, confirmPassword} =  req.body

    if(!newPassword || !confirmPassword){
        return res.status(400).json({
            success: false,
            message: "Please provide both password fields"
        })
    }

    try {
        var decoded = jwt.verify(token, process.env.JWT_VERIFY_SECRET);
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid or expired reset token"
        })
    }

    if(newPassword !== confirmPassword){
        return res.status(400).json({
            success: false,
            message: "Password not match"
        })
    }

    const hash = bcrypt.hashSync(newPassword, 10);
    await User.findByIdAndUpdate(decoded._id,{password: hash})
    return res.status(200).json({
        success: true,
        message: "Password update done"
    })
}

let resendVarificationEmail = async(req,res)=>{
    let {email} = req.params
    if(!email || !emailRegex.test(email)){
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email"
        })
    }
    let existingUser = await User.findOne({email: email})
    if(!existingUser){
        return res.status(400).json({
            success: false,
            message: "Email not found"
        })
    }
        let verificationToken = jwt.sign({
        _id: existingUser._id,
        email: existingUser.email,
        role: existingUser.role
    },process.env.JWT_VERIFY_SECRET,{
        expiresIn: '7d'
    })

    verificationEmail(email,verificationToken)
   res.status(200).json({
    success: true,
    message: "Check your email"
   })
}



// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTlkNGVkNTY2NGE3ZjkxOTk0MGUxYjEiLCJlbWFpbCI6InNoYXdvbi5jaXQuYmRAZ21haWwuY29tIiwiaWF0IjoxNzg5MjA4MzcwLCJleHAiOjE3ODk0Njc1NzB9.wmg7tsn_Num5ypLBvSEC_Bvw6T9On5H_2OHIJxH-y9w

// http://localhost:5000/api/v1/auth/verify/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YWFhMGQ2OGYzOGY2YjdmNjBjZjE2YjEiLCJlbWFpbCI6ImhhbmlmbWRkZXZlbG9wZXJAZ21haWwuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3OTYwMjEyMjcsImV4cCI6MTc5NjYyNjAyN30.9h9xm8RijzgWqP99wMtMaT-DFtwvw4U2ItLwpreLZzE

module.exports = {registrationController,loginController,verifyEmailController,forgotPassword,resetPassword,resendVarificationEmail}