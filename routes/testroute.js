const mongoose = require('mongoose');
const testschema = require('../schema');
exports.testcheck = async (req,res) =>{
    const {username} = req.body;
    if (username === "admin"){
        const newUser = new testschema({username})
        await newUser.save()
        .then(()=>{
            console.log("Successfully saved admin user");
        }).catch((err)=>{
            console.log("Error saving admin user", err);
        });
        // res.send({message: "User verfied as admin", sucess: true})
        res.status(200).json({message: "User verfied as admin", success: true});
    }
    else{
        res.send({message:"User not verified to call this api", success: false})
    }
    
    // res.send(`Just Testing the test route triggered by ${username}`)
    // console.log(`Test route triggered by ${username}`);
}