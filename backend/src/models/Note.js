import mongoose from "mongoose";

//! 1)Create the schema
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } //! this is for the time createdAt and updatedAt this is provide by the mongoose automatically if we want we write it manullay as above
);

//! 2) model based off of the schema
//TODO this line of the code explain that the in our project every notes model has the noteSchema Properties like the title, content
export const Note = mongoose.model("Note", noteSchema);
