const express = require('express')
const app = express() //instance of expressjs application

/*
This function is known as request handler
(req,res) => {
    res.send("Hello from the server")
}
 */
app.use("/test",(req,res) => {
    res.send("Hello from the server updated")
})
app.use("/",(req,res) => {
    res.send("Welcome to the server updated")
})


//listen have the second parameter is a callback function which only runs if server running succesfully
app.listen(7777,() => {
    console.log("Server is Running.......");
}) //port to listen