import express from "express";
import sum from "./sum.js";

const app=express();
const PORT=8000;

app.use(express.json());


app.listen(PORT,()=>{
    console.log(`Server is Running at port ${PORT}`);
})

app.get("/home", async(req,res)=>{
    res.json({
        msg:"I am learning CI/ CD"
    });
})

app.get("/getSum/:a/:b",async(req,res)=>{
    const {a,b}=req.params;
    res.json({
        answer :sum(parseInt(a),parseInt(b))
    });
})