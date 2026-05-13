const express = require('express')
const app = express();
const port = process.env.PORT || 8000;
const cors = require('cors')

app.use(cors());
app.use(express.json());
app.get('/',(req,res)=>{
    res.send('Hello from users world');
})

/*app.get('/users',(req,res)=>{
    res.send('users are waking up');;
})*/

const users=[
    {id:1, name:'john',email:'john@gmail.com'},
    {id:2, name:'mishu',email:'mishu@gmail.com'},
    {id:3, name:'sapa',email:'sapa@gmail.com'},
];

app.get('/users',(req,res)=>{
    res.send(users);
})

app.post('/users',(req,res)=>{
    const newUser = req.body;
    newUser.id=users.length+1;
    users.push(newUser);
res.send({success:true, data: newUser, message:'post method is working'});
})
app.get('/products',(req,res)=>{
    res.send('products are showing')
})


app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})