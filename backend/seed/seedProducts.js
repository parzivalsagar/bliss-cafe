import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

const products = [
  { name: "Cappuccino", description: "Espresso with steamed milk foam.", price: 120, category: "Hot Coffee" },
  { name: "Espresso", description: "A strong shot of pure coffee.", price: 80, category: "Hot Coffee" },
  { name: "Latte", description: "Espresso with creamy steamed milk.", price: 140, category: "Hot Coffee" },
  { name: "Americano", description: "Espresso with hot water.", price: 100, category: "Hot Coffee" },
  { name: "Mocha", description: "Coffee with chocolate and milk.", price: 160, category: "Hot Coffee" },
  { name: "Cold Coffee", description: "Chilled blended coffee.", price: 130, category: "Cold Coffee" },
];

connectDB()
  .then(async () => {
    for (const product of products) {
      await Product.updateOne({ name: product.name }, { $set: product }, { upsert: true });
    }

    console.log(`${products.length} sample products inserted/updated in MongoDB.`);
    await mongoose.disconnect();
  })
  .catch(async (error) => {
    console.error("Seeding failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  });
