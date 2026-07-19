const express = require('express');
const cors = require('cors');
const app = express();
const mysql=require('mysql2');

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'2277992794',
    database:'StudentsDetails'
});

db.connect((err)=>{
    if(err){
        console.log("Error connecting to the database");
        return
    }
    console.log("connected with database");
});

app.get('/',(req,res)=>{
    console.log("Default Route");
    db.query('select * from students',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log('Data:',result);
        res.send(result);
    })
});

app.post('/add-item',(req,res)=>{
    console.log(req.body)
    res.send("added succesfully!")
    db.query(`insert into students (StudentName,StudentFather,StudentRollNo,StudentEmail,StudentBranch,StudentCollege,StudentMobileNo) values (?,?,?,?,?,?,?);`,[req.body.Name,req.body.FatherName,req.body.Roll_No,req.body.Email,req.body.Branch,req.body.College,req.body.mobileNo],(err,results)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log("created succesfully");
    })
});

app.delete('/delete',(req,res)=>{
    console.log(req.body)
    db.query(`delete from students where StudentId=${req.body.value};`,(err,results)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log("created succesfully");
    })
})

app.listen(3000,()=>{
    console.log('server started running on port 3000')
});