
const mongoose = require('mongoose')
const userModel = require('../models/userModel')

exports.registerUser = async(req,res)=>{
    try {

        let {userName, password, email} = req.body
        let existingUser = await userModel.findOne({email:email})

        if(existingUser){
            res.status(409).json({message:"User with the Email id already registered"})
        }else{
            let newUser = new userModel({userName,password,email})
            await newUser.save()
            res.status(201).json({message:"Succesfully registered", newUser})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Something went wrong with the server"})
    }
}

exports.loginUser = async(req,res)=>{
    try {
        let {email, password} = req.body
        let existingUser = await userModel.findOne({email:email})

        if(existingUser){
            if(existingUser.password == password){
                res.status(200).json({message:"Login Success"})
            }else{
                res.status(409).json({message:"Invalid password"})
            }
        }else{
            res.status(400).json({message:"User not registered"})
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Something went wrong with the server"})
    }

}