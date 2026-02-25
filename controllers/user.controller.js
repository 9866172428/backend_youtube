const User = require("../models/User.model");

// controller to create user

const createUser = async(req, res) => {
    try{
       const {username, email, role} = req.body;

       // validation
       if(!username || !email){
         return res.status(400).json({message : "Username and email are required"})
       }

       // check if user already exists
       const existingUser = await User.findOne({email})
       if(existingUser){
         return res.status(409).json({message : "User with this email already exists"})
       }

       // create new user
       const newUser = new User({
        username, email, role
       })

       // save user
       await newUser.save()

       return res.status(201).json({message : "User created", user: newUser})
       
    }catch(err){
        console.log("err", err.message)
        return res.status(500).json({message : "Internal server error", error: err.message})
    }
}

// function to get users

const getUsers = async(req, res) => {
    try{
       // Pagination
       // get page number
       const page = parseInt(req.query.page) || 1;
       // get the set limit
       const limit = parseInt(req.query.limit) || 3;

        // how many docs/users to skip
       const skip = (page - 1) * limit;
       
       // get total count
       const totalUsers = await User.countDocuments();
       
       // pipeline
       const data = await User.aggregate([
        // stage 1
        {
           $sort : {
             createdAt : -1 // recently created users will come at top
           }
        },
        // stage 2
        {
         $skip : skip
        },
        // stage 3
        {
          $limit : limit
        }
       ])

       // return response
       // 200 - success (OK)
       return res.status(200).json({
         message : "fetched users", 
         data,
         pagination: {
           currentPage: page,
           totalPages: Math.ceil(totalUsers / limit),
           totalUsers,
           limit
         }
       })

    }catch(err){
      console.log("err", err)
      return res.status(500).json({message: "Server error", error: err.message})
    }
}

module.exports = {createUser, getUsers}