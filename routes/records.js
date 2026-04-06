const express=require('express');

const router=express.Router();

const{records}=require('../data/store');




router.post('/',(req,res)=>{

    const {amount, type, category}=req.body;

    if(!amount || !type || !category)
    {
        return res.status(400).json({
            message: "All Fields (amount,type,category) are Required"
        });
    }

    if(type!=='income' && type!=='expense'){
        return res.status(400).json({
            message:"Type Must be Income or Expense"
        });
    }

    const newRecord={

        id:records.length+1,
        amount,
        type,
        category,
        date:new Date()

    };
    
    records.push(newRecord);
    res.json(newRecord);

});




router.get('/',(req,res)=>{
    res.json(records);

});


router.get('/filter',(req,res)=>{

    const {type,category}=req.query;
    let filtered=records;
    
    if(type){
        filtered=filtered.filter(r=> r.type==type);

    }

    if(category)
    {
        filtered=filtered.filter(r=>r.type==category);

    }

        res.json(filtered);


});

module.exports=router;

