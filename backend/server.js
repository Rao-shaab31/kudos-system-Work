const express = require('express');
const app = express();

app.use(express.json());

let kudos = [];

app.get('/api/kudos', (req,res)=>{
  res.json(kudos.filter(k => k.is_visible));
});

app.post('/api/kudos',(req,res)=>{
  const item = {
    id: Date.now(),
    sender_id:req.body.sender_id,
    receiver_id:req.body.receiver_id,
    message:req.body.message,
    is_visible:true,
    created_at:new Date()
  };

  kudos.push(item);
  res.json(item);
});

app.delete('/api/kudos/:id',(req,res)=>{
  kudos = kudos.filter(k=>k.id != req.params.id);
  res.json({message:"Deleted"});
});

app.listen(3000,()=>console.log("Kudos API running"));