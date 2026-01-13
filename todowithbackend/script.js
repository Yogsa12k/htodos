 const express = require("express")
 const app = express()
 const cors = require("cors")
app.use(cors())
 app.get('/todos' , function(req , res){
     let idd = 1;
     let obj = {}
     let arr = []
     let num = Math.floor(Math.random() * 8) + 1;
     for(let i = 0; i<=num; i++)
     {
        obj = {
            id : idd++,
            title : "title of the thing",
            description : "this is description"
        }
        arr.push(obj)
     }
     res.json({
        todo : arr
     })
 })
 app.listen(3000)
 

 