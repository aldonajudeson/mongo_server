const express= require("express")
const mongoose= require("mongoose")
const app=express()

app.use(express.urlencoded({extended:true}))

mongoose.connect("mongodb://127.0.0.1:27017/testdb")

const Cat = mongoose.model('Cat', { name: String, breed:String, age: Number });

app.get("/",(req,res)=>{
    res.sendFile("X:/Aesthetix_projects/Backend/myApps/mongoserver/views/catName.html")
})


app.post("/cats",(req,res)=>{
    const {catname,catbreed,catage}=req.body
    const kitty = new Cat({ name: catname, breed: catbreed, age: catage });
    kitty.save().then(() => console.log('meow'));
    res.send("Cat Added")
})


app.listen(5000,()=>{
    console.log("Server is running on 5000");
})
