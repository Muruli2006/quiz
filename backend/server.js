const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const questions = [
{
question:"Capital of India?",
options:["Delhi","Mumbai","Chennai","Kolkata"],
answer:"Delhi"
},
{
question:"5 + 3 = ?",
options:["6","7","8","9"],
answer:"8"
}
];

app.get("/questions",(req,res)=>{
res.json(questions);
});

app.listen(3000,()=>{
console.log("Server running on port 3000");
});