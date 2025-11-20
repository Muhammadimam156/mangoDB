const mongoose = require('mongoose');
    // mogoose connections my first one 
mongoose.connect('mongodb://localhost:27017/myDatabaseName', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('MongoDB connection error:', err);
});

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    userName : String,
    age: Number
});

module.exports = mongoose.model('User' , userSchema);
