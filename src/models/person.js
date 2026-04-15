import mongoose from "mongoose";

// Define schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: Number,
  favoriteFoods: [String],
});

// Export model
export const Person = mongoose.model("Person", personSchema);
