
const mongoose = require ('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/testapp1")
.then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(err));

const userSchema = mongoose.Schema({
    image: String,
    email: String,
    name: String,

})

module.exports =  mongoose.model('user', userSchema)