import mongoose, { Schema } from "mongoose";

const PlantSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  categories: [{ type: String }],
  available: { type: Boolean, default: true },
  imageUrl: { type: String, required: true },
  type: { type: String, required: true },
  description: { type: String, required: true },
  stockQuantity: { type: Number, default: 0 },
});

const Plant = mongoose.model("Plant", PlantSchema);
export default Plant;
