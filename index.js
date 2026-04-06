

const express=require('express');

const app=express();

app.use(express.json());


const userRoutes=require('./routes/users');
const recordRoutes=require('./routes/records');

const summaryRoutes=require('./routes/summary');




app.use('/users',userRoutes);
app.use('/records',recordRoutes);
app.use('/summary',summaryRoutes);




app.get('/',(req,res)=>{
    res.send('backend Running');
});

app.listen(3000,()=> {
    console.log('Server Running on Port No');
}); 