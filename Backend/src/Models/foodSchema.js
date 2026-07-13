import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  foodName: { type: String, required: true },
  quantity: { type: String, required: true },
  imageUrl: String,
  location: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point"
    },
    coordinates: {
      type: [Number], 
      required: true
    }
},
  status: { type: String, enum: ["available", "booked", "collected"], default: "available" },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

foodSchema.index({ location: "2dsphere" });

export default mongoose.model("Food", foodSchema);
