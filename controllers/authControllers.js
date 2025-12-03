const authModel=require("../models/authModel")
const {hashPassword, comparePassword}=require("../helper/authHelper")
const jwt=require("jsonwebtoken")
const registerController=async (req,res)=>{
    try{
        const {name,email,password,phone,address,answer}=req.body
        if(!name)
        {
            res.status(404).send({Error:"Name is required"})
        }
        if(!email)
        {
            res.status(404).send({Error:"Email is required"})
        }
        if(!password)
        {
            res.status(404).send({Error:"Password is required"})
        }
        if(!phone)
        {
            res.status(404).send({Error:"Phone number is required"})
        }
        if(!address)
        {
            res.status(404).send({Error:"Address is required"})
        }
        if(!answer)
        {
            res.status(404).send({Error:"Answer is required"})
        }
        let existinguser=await authModel.findOne({email})
        if(existinguser)
        {
            res.status(200).send({
                success:true,
                message:"User already exists please login"
            })
        }
        const hashedPassword=await hashPassword(password)
        const user=await new authModel({name,email,phone,address,answer,password:hashedPassword}).save()
        res.status(202).send({
            success:true,
            message:"User created successfully",
            user
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new user",
            error
        })
    }
}

const loginController=async (req,res)=>{
    try{
        const {email,password}=req.body
        if(!email || !password)
        {
            return res.send({Error:"Invalid email or password"})
        }
        const user=await authModel.findOne({email})
        if(!user)
        {
            res.status(404).send({
                success:false,
                message:"Email is not registerred"
            })
        }
        const match=await comparePassword(password,user.password)
        if(!match)
        {
            res.status(404).send({
                success:false,
                message:"Invalid Password"
            })
        }
        let token=jwt.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:"10d"})
        res.status(200).send({
            success:true,
            message:"User logged in successfully",
            user:{
                name:user.name,
                email:user.email,
                password:user.password,
                phone:user.phone,
                address:user.address,
                answer:user.answer,
                role:user.role
            },
            token
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while logging in user",
            error
        })
    }
}

const getAllUsersController=async (req,res)=>{
    try{
        let users=await authModel.find({})
        res.status(200).send({
            success:true,
            message:"Got all users",
            users
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all users",
            error
        })
    }
}

const forgotPasswordController=async (req,res)=>{
    try{
        const {email,answer,newPassword}=req.body
        if(!email)
        {
            res.status(400).send({Error:"Please enter email address"})
        }
        if(!answer)
        {
            res.status(400).send({Error:"Please enter answer"})
        }
        if(!newPassword)
        {
            res.status(400).send({Error:"Please enter new password"})
        }
        let user=await authModel.findOne({email,answer})
        if(!user)
        {
            res.status(401).send({
                success:false,
                message:"Please enter correct email or answer"
            })
        }
        let hashed=await hashPassword(newPassword)
        await authModel.findByIdAndUpdate(user._id,{password:hashed})
        res.status(200).send({
            success:true,
            message:"Password changed successfully"
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while changing the password",
            error
        })
    }
}

const testController= (req,res)=>{
    res.send("Test Controller")
}

module.exports={registerController,loginController,getAllUsersController,testController,forgotPasswordController}