import express from 'express';
import dotenv from 'dotenv'
import connectDB from './config/dbconfig.js';
dotenv.config();

const app = express();
connectDB();
const PORT = process.env.PORT || 5000;
app.get('/',(req,res)=>{
     res.send({
        message:"Testing API",
        success: true
     })
})

app.post('add-todo',(req,res)=>{

})


app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})