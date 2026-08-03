import express from 'express'
const app=express()
const port=3000
app.get('/',(req,res)=>{
    return res.json({msg:"Hello from Nirmal dev"})
})
app.listen(port,()=>{
    console.log("Server is up and running")
})