const express=require('express');

const router=express.Router();

const {records}=require('../data/store');


router.get('/',(req,res)=>{

    let totalIncome=0;
    let totalExpense=0; 

    records.forEach(record=>{

        if(record.type==='income')
        {
            totalIncome+=record.amount;

        }


        else if(record.type==='expense')
        {
            totalExpense+=record.amount;
        }
    });


    const balance=totalIncome-totalExpense;

    res.json({
        totalIncome,totalExpense,balance
    });
});

module.exports=router;