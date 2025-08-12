const express = require("express");
const  authMiddleware  = require("../middleware/authMiddleware");
const  Account  = require("../models/account-models");
const { default: mongoose } = require("mongoose");


const router = express.Router();

router.get("/balance",authMiddleware, async(req,res) => {
    const account = await Account.findOne({
        userId: req.userId
    });

    res.json({
        balance : account.balance
    })
});

router.post("/transfer", authMiddleware, async(req,res) => {
    const session = await mongoose.startSession();

    session.startTransaction();

    const {amount, to } = req.body;

    console.log("amount:", amount)
     
    // fetch the account within the transction

    const account = await Account.findOne({
        userId: req.userId
    }).session(session);

    const amt = Number(amount);

    if(!account || account.balance < amt) {
        await session.abortTransaction();
        return res.status(400).json({
            message : "Insufficient balance"
        })
    }

    const toAccount = await Account.findOne({
        userId: to
    }).session(session);

    if(!toAccount) {
        await session.abortTransaction();
        return res.status(400).json({
            message: "Invalid account"
        })
    }

    // perform the transfer

    await Account.updateOne({
        userId: req.userId
    },
{
    $inc : {balance: -amt}
}).session(session);

await Account.updateOne({
    userId: to
},
{
    $inc: {balance : amt}
}).session(session);

// Commit the transction

await session.commitTransaction();

res.json({
    message: "Transfer successful"
})
})


module.exports = router;