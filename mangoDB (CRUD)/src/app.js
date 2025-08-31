const express = require('express');
const app = express();
app.use(express.json());
const userModel = require('./userModel');

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/create',  async (req, res) => {
     let createdUser = await  userModel.create({
        name: "ayesha",
        email: "imam@gmail.com",
        userName : "ayes",
        age: 20
    })
    res.send(createdUser)
})

app.get('/update' , async (req ,res) => {

    const updatedUser =   await userModel.findOneAndUpdate({userName : "imam" } , {userName : "muhammad imam"}  , {new : true})
    res.send(updatedUser)
})

app.get('/read', async (req, res) =>{
   const allUsers  =   await userModel.find()
   res.send(allUsers)

} )

app.get('/delete', async (req, res) =>{
   const deletedUser =   await userModel.findOneAndDelete({userName : "ayes" })
   res.send(deletedUser)

} )
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
