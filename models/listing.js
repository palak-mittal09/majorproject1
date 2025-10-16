// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;

// const listingSchema = new Schema({
//   title:{
//     type: String,
//     required: true,
//   },
//   description: String,
//   image:{
//     type: String,
//     default: 
//     "https://images.unsplash.com/photo-1756260897483-7cfc313b7534?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     set : (v) => 
//       v === ""
//         ? "https://images.unsplash.com/photo-1756260897483-7cfc313b7534?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//         : v,
  
//   },
//   price: Number,
//   location: String,
//   country : String,
// });

// const Listing = mongoose.model("Listing" , listingSchema);














const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");  

const listingSchema = new Schema({
    title: {
       type :  String,
       required: [true, "something is wrong!"],
    },   
    description: String,
    image: {
      url: String,
      filename: String,
    },
//     image: {
//   filename: {
//     type: String,
//     default: "listingimage"
//   },
//   url: {
//     type: String,
//     default: "https://plus.unsplash.com/premium_photo-1684508638760-72ad80c0055f?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     set: (v) => {
//     return v === "" 
//         ? "https://images.unsplash.com/photo-1756260897483-7cfc313b7534?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//         : v;
// },

//   }
// },

    // image: {
    //    type :  String,
    //    default:
    //    "https://images.unsplash.com/photo-1756260897483-7cfc313b7534?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    //    set: (v) => 
    //     v === "" 
    //    ? "https://images.unsplash.com/photo-1756260897483-7cfc313b7534?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    //     : v,
    // },   
    price : Number,
    location: String,
    country: String,
   reviews: [ 
      {
        type: Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
    owner : {
      type: Schema.Types.ObjectId,
      ref : "User",
    },
    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});
   

listingSchema.post("findOneAndDelete", async(listing) => {
  if(listing) {
    await Review.deleteMany({_id: { $in: listing.reviews} });
  }
})

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing; 

// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;
// const Review = require("./review.js");

// const listingSchema = new Schema({
//   title: {
//     type: String,
//     required: [true, "Listing must have a title"],
//   },
//   description: {
//     type: String,
//     required: [true, "Listing must have a description"],
//   },
//   image: {
//     filename: {
//       type: String,
//       default: "listingimage",
//     },
//     url: {
//       type: String,
//       default:
//         "https://images.unsplash.com/photo-1756260897483-7cfc313b7534?q=80&w=687&auto=format&fit=crop",
//       set: (v) => {
//         return v === ""
//           ? "https://images.unsplash.com/photo-1756260897483-7cfc313b7534?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//           : v;
//       },
//     },
//   },
//   price: {
//     type: Number,
//     min: 0,
//     required: [true, "Listing must have a price"],
//   },
//   location: {
//     type: String,
//     required: [true, "Listing must have a location"],
//   },
//   country: {
//     type: String,
//     required: [true, "Listing must have a country"],
//   },
//   reviews: [
//     {
//       type: Schema.Types.ObjectId,
//       ref: "Review",
//     },
//   ],
// });

// // Cascade delete reviews when listing is deleted
// listingSchema.post("findOneAndDelete", async (listing) => {
//   if (listing) {
//     await Review.deleteMany({ _id: { $in: listing.reviews } });
//   }
// });

// const Listing = mongoose.model("Listing", listingSchema);
// module.exports = Listing;

// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;
// const Review = require("./review");

// const listingSchema = new Schema({
//   title: { type: String, required: true },
//   description: String,
//   image: {
//     filename: { type: String, default: "listingimage" },
//     url: {
//       type: String,
//       default: "https://via.placeholder.com/600x400",
//       set: (v) => v === "" ? "https://via.placeholder.com/600x400" : v,
//     },
//   },
//   price: { type: Number, min: 0 },
//   location: String,
//   country: String,
//   reviews: [{ type: Schema.Types.ObjectId, ref: "Review" }],
// });

// listingSchema.post("findOneAndDelete", async (listing) => {
//   if (listing) {
//     await Review.deleteMany({ _id: { $in: listing.reviews } });
//   }
// });

// module.exports = mongoose.model("Listing", listingSchema);
