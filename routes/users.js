const express = require("express");
const router = express.Router();

const User = require("../models/user");

// routes


// CRUD Operations



// View/Read
router.get('/users',async(req,res)=>{
    try{
        const users = await User.find();
        res.status(200).json(users);
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message});
    }
})

router.post('/users',async(req,res)=>{
    try{
        const{name,age,weight} = req.body;
        const user = new User({name,age,weight});
        await  user.save();
        res.status(200).json({
            success:true,
            user:user
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
})


// Update
router.put('/users/:id',async(req,res)=>{
  const{id} = req.params;
  const{name,age,weight} = req.body;

  try{
    const updatedUser = await User.findByIdAndUpdate(id,{name,age,weight});
if(!updatedUser){
    res.json({
        message:"User not found"
    })
}
res.status(200).json({
    success:true,
    user:updatedUser
})

  }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
}
})

router.delete('/users/:id',async(req,res)=>{
    const{id} = req.params;
    try{
        const deletedUser = await User.findByIdAndDelete(id);
        if(!deletedUser){
            res.status(404).json({
                message:"User not found"
            })   
    }
    res.status(200).json({
        success:true,
        user:deletedUser
    })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        });
    }
});

module.exports = router;