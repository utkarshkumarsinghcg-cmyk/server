// console.log("Hello from js ")

const express = require("express");

const app = express();


const users = [
  { id: 1, name: "Arjun", role: "student" },
  { id: 2, name: "Priyesha", role: "mentor" },
   { id: 3, name: "Amrit", role: "student" },
  { id: 4, name: "Utkarsh", role: "mentor" }
];


app.get("/", (req, res) => {
  res.send("Utkarsh kumar singh");
});

app.get("/users/:_userid", (req, res) => {
    console.log("this is req", req.params);
    console.log("this is req",req)
    
  res.status(200).json(users);
});


app.get("/users:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});





app.listen(3000, () => {
  console.log("Server started on port 3000");
});
