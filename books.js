
// https://mongoosejs.com/docs/index.html // for full documentation practice
const mongoose = require('mongoose');


main()
  .then(()=>{
    console.log("connection suscesful");
  })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

// proper schema formate 
const bookSchema = new mongoose.Schema({
    title:{
        type: String,
        require: true,
    },
    author:{
        type:String,
    
    },
    price:{
        type:Number,
        min: [1, "price is too low for Amazone selling"],
    },
    discount:{
        type: Number,
        default:0,
    },
    category:{
        type:String,
        enum: ["fiction ", "nonfiction"],
    }
});

const Book = new mongoose.model("Book", bookSchema);

Book.findByIdAndUpdate('692c0013e4923c6e7ecf9cdd', { price:-500},{runValidators: true})
  .then((res)=>{
    console.log(res);
  })
  .catch((err)=>{
    console.log(err.errors.price.properties.message);
  });



// isnert a docuent in Book collection

// let book1 = new Book({
//     title:"Marvel comic",
    
//     price:399,
//     catergory:"fiction",
// });

// book1
//     .save()
//     .then((res)=>{
//         console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });




// isnert a docuent in Book collection
// let book1 = new Book({
//     title:"Mathematics VII",
    
//     price:1200,
// });

// book1
//     .save()
//     .then((res)=>{
//         console.log(res);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });
