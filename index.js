const mongoose = require('mongoose');


main()
  .then(()=>{
    console.log("connection suscesful");
  })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

// const Employee =mongoose.model("Employee", userSchema);


const User =  mongoose.model("User", userSchema);


// User.findByIdAndDelete('692bef3231215ec245863408').then((res)=>{
//     console.log(res);
// });




// User.deleteOne({name: "Adam" }).then((res)=>{
//     console.log(res);
// });

// User.deleteMany({age:75 }).then((res)=>{
//     console.log(res);
// });





// const user2 = new User({
//     name:"suheel",
//     email: "susheel@yahoo.in",
//     age:21
// });

// user2
//     .save()
//     .then((res) =>{
//         console.log(res);
//     })
//     .catch((err) =>{
//         console.log(err);
//     });




// User.findOneAndUpdate({name:"suheel"}, {age:67}, {new: true})
//     .then((res) =>{
//         console.log(res);
//     })
//     .catch((err) =>{
//         console.log(err);
//     });