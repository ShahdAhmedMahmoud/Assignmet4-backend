const path = require("node:path")
const fs = require("node:fs")
const express = require("express")
const absolutePath = path.resolve("./users.json")
function read(){
    let data ;
     data = fs.readFileSync(absolutePath,{encoding:"utf-8"})
    return JSON.parse(data)
}
function write(data){
    fs.writeFileSync(absolutePath,JSON.stringify(data))
}
const app = express()
app.use(express.json()) 
//1. Create an API that adds a new user to your users stored in a JSON file.
app.post("/users",(req,res,next)=>{
    let users = read()
    let {name,age,email} = req.body
     let exit = users.find((user)=>user.email===email)
    if(exit){
        return res.status(400).json({message:"User already exists"})
    }
     users.push({name,age,email})
    write(users)
    res.status(201).json({message:"User added successfully"})
})
// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params.
app.patch("/users/:id",(req,res,next)=>{
    let users = read()
    let id = req.params.id
    let {name,age,email} = req.body
    let user = users[id]
    if(!user){
        return res.status(404).json({message:"User not found"})
    }
    if(name) user.name = name
    if(age) user.age = age
    if(email) user.email = email
    write(users)
    res.status(200).json({message:"User updated successfully"})
})
// 3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.
app.delete("/users/:id",(req,res,next)=>{
    let users = read()
    let id = req.params.id || req.body.id
    let user = users[id]
    if(!user){
        return res.status(404).json({message:"User not found"})
    }
    users.splice(id,1)
    write(users)
    res.status(200).json({message:"User deleted successfully"})
})
// 4. Create an API that gets a user by their name. The name will be provided as a query parameter.
app.get("/users/getByName",(req,res,next)=>{
    let users = read()
    let name = req.query.name
    let user = users.find((user)=>user.name===name)
    if(!user){
        return res.status(404).json({message:"User not found"})
    }
    res.status(200).json(user)
})
// 5. Create an API that gets all users from the JSON file.
app.get("/users",(req,res,next)=>{
    let users = read()
    res.status(200).json(users)
})
// 6. Create an API that filters users by minimum age.
app.get("/users/filter",(req,res,next)=>{
    let users = read()
    let minAge = parseInt(req.query.minAge)
    let user = users.find((user)=>user.age<=minAge)
    if(!user){
        return res.status(404).json({message:"No users found "})
    }
    let filteredUsers = users.filter((user)=>user.age>=minAge)
    res.status(200).json(filteredUsers)
})
// 7. Create an API that gets User by ID.
app.get("/users/:id",(req,res,next)=>{
    let users = read()
    let id = req.params.id || req.body.id
    let user = users[id]
    if(!user){
        return res.status(404).json({message:"User not found"})
    }
    res.status(200).json({message:"done",user})
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})
