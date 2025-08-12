const express = require("express");
const zod = require("zod");
const User = require("../models/user-model");
const Amount = require("../models/account-models");
const jwt = require("jsonwebtoken");
const {JWT_SECRET} = require("../config");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const signupBody = zod.object({
    username: zod.string().email(),
     password: zod.string(),
    firstname: zod.string(),
    lastname: zod.string()
   
})

router.post("/signUp", async(req,res) =>{
    const success = signupBody.safeParse(req.body);

    if(!success){
        return res.status(411).json({
            message: "Given imput is invald types corrext input "
        })
    }

    const existingUser = await User.findOne({
        username: req.body.username
    })

    if(existingUser){
        return res.status(411).json({
            message: "This email already exists"
        })
    }

    const user = await User.create({
        username: req.body.username,
        password: req.body.password,
        firstname: req.body.firstname,
        lastname: req.body.lastname
    })

    const userId = user._id;

    // Create a new account for new users

    await Amount.create({
        userId,
        balance: 1+Math.random()*10000
    })



    const token = jwt.sign({
        userId
    }, JWT_SECRET);

    res.json({
        message: "User created Successfully",
        token : token
    })



   
});

const signinBody = zod.object({
    username : zod.string().email(),
    password: zod.string()
})

router.post("/signin", async (req,res)=>{

    const success = signinBody.safeParse(req.body);

    if(!success){
        return res.status(411).json({
            message : "Invalid Inputs"
        })
    }

    const user = await User.findOne({
        username: req.body.username,
        password: req.body.password
    })

    console.log("user:" , user);

    if(user){
        const token = jwt.sign({
            userId: user._id,

        },JWT_SECRET)

        res.json({
            token
        })
        return
    }

    res.status(411).json({
        message : "error while logingIn"
    })
    

});

const updateUserBody = zod.object({
    username: zod.string().optional(),
    firstname: zod.string().optional(),
    password: zod.string().optional(),

})

router.put("/",authMiddleware, async(req,res) => {
    const {success} = updateUserBody.safeParse(req.body);

    if(!success){
        res.status(411).json({
            message: "error while updating information"
        })
    }

    await User.updateOne({
        _id:req.userId},
        req.body
    )

        res.json({
        message: "Updated successfully"
    })
});

router.get("/bulk",async(req,res)=>{
    const filter = req.query.filter;
    const users = await User.find({
        $or:[{
            firstname: {
                "$regex" : filter
            }
            
        },
    {
        lastname: {
            "$regex": filter
        }
    }]
    })

    res.json({
        user: users.map(user=>({
            username : user.username,
            firstname : user.firstname,
            lastname : user.lastname,
            _id: user._id
        }))

    })
})

module.exports = router;