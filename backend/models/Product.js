import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "", trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, default: "Coffee", trim: true },
});

export default mongoose.model("Product", productSchema);
