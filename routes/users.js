const express=require('express');
const router=express.Router();

const {users}= require('../data/store');

router.post('/', (req,res)=>{

    const {name, role}=req.body;
    
    

    if(!name || !role)
    {
        return res.status(400).json({
            message: "Name and Role Required"
        });
    }

    if(role!=='admin' && role!=='viewer' && role!=="analyst")
    {
        return res.status(400).json({
            message: "Role Must be admin, Viewer, or Analyst"
        });
    }

    const newUser={
        id:users.length+1,
        name, 
        role
    };


    users.push(newUser);
    res.json(newUser);

});

router.get('/',(req,res)=>{
    res.json(users);

});

module.exports=router;

