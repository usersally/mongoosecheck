import { Person } from "../models/person.js";

// Create and save a person
export const createAndSavePerson = async () => {
  try {
    const person = new Person({
      name: "Sally",
      age: 22,
      favoriteFoods: ["pizza"],
    });

    const data = await person.save();

    console.log(data);
  } catch (err) {
    console.log(err);
  }
};
