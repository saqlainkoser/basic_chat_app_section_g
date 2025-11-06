const express = require("express")
const {createServer }= require("http")
const {Server} = require("socket.io")

const app= express()
const server = createServer(app)
app.set("view engine","ejs")

const io = new Server(server)

const users = new Map()


app.get("/",(req,res)=>{
    res.render("index")
})

io.on("connection" ,(socket)=>{
    socket.on("join",(username)=>{
        // console.log(username + " : " + socket.id );
        users.set(socket.id,username)
        io.emit("users", Array.from(users.values()))
        console.log(users)
    })
})


server.listen(7979,()=>{
    console.log("Server is running on http://localhost:7979");
    
})
