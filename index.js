const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./Schemas/userSchema')
const productModel = require('./Schemas/productSchema')
const skinTypeModel = require('./Schemas/skinTypeSchema')

//Creating a Server
const app = express();
//instead of json to aob Process
app.use(express.json())

//Register Endpoint
app.post('/register',(req,res)=>{
    let userCred = req.body;
    try{
        bcrypt.hash(userCred.password,10,async(err,hashp)=>{
            if(hashp){
                userCred.password  = hashp;
                let user = await userModel.create(userCred)
                res.status(201).send({"message":"Your Information Registered Successfully"})
            }
        })
    }
    catch(err){
        console.log(err)
    }
})


app.post("/login",async(req,res)=>{
    //apply try and catch then check the email if its correct valid user if not user not found then password if correct valid user if not incorrec password  then everthing is successful then we should create token 
    let userCred = req.body;
    try{
        let data = await userModel.findOne({email:userCred.email})
        if(!data){
            res.send({"message":"User Not Found"})
        }
        else{
           bcrypt.compare(userCred.password,data.password,(err,success)=>{//first user password then the db password
            if(success){
                jwt.sign(userCred.email,"Skincare@123",(err,token)=>{
                    if(token){
                        res.send({"message":"User Login Success","Token":token})
                    }
                    else{
                        res.send({"message":"Token Not Generated"})
                    } }) }
            else{
                res.send({"message":"Incorrect Password"})
            } } ) } }
    catch(err){
        console.log(err)
    }
})

///////////////Product endpoint//////////////
app.get('/products',async (req,res)=>{
   try{
    let data = await productModel.find()
    res.send(data)
   }
   catch(err){
    console.log(err)

   }
})

mongoose.connect("mongodb://localhost:27017/SkinWise")
.then(()=>console.log("Connected to Database"))
.catch((err)=>console.log(err))
app.listen(4545,()=>{
  console.log("Server running on port no 4545")
})
  