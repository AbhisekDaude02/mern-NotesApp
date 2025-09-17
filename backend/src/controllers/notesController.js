import { Note } from "../models/Note.js";

//! Get all notes
export const getAllNotes = async (req, res) => {
  try {
    //! This sort({createdAt: -1}) help us to arrange the data as new at the top
    const notes = await Note.find().sort({createdAt: -1}); 
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//! Get the note by the id

export const getNoteById = async (req, res) => {
  try {
    const noteid = await Note.findById(req.params.id);
    if (!noteid) return res.status(404).json({ message: "Note Not Found" });
     res.json(noteid);
    
  } catch (error) {
    console.error("Error in getNotesByNotes controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//! Create a note
export const createNotes = async (req, res) => {
  console.log("POST /api/notes hit");
  try {
    console.log("Request body:", req.body);
    const { title, content } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const newNote = new Note({ title, content });
    console.log("New note created:", newNote);
    const savedNote = await newNote.save();
    console.log("Note saved:", savedNote);

    res.status(201).json({
      message: "Note created successfully",
      note: savedNote,
    });
  } catch (error) {
    console.error("Error in the createNotes controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//! Update note (dummy for now)
export const updateNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }
    );
    if (!updatedNote) {
      return res.status(404).json({ message: "Note Not Found " });
    }
    res
      .status(200)
      .json({ message: "Note Updated succesfully!", Updates: updatedNote });
  } catch (error) {
    console.error("The error occur in the updateNotes Controller", error);
    res.status(500).json({ message: "Internal Server error" });
  }
};

//! Delete note (dummy for now)
export const deleteNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const deletenote = await Note.findByIdAndDelete(req.params.id, {
      title,
      content,
    });

    if (!deletenote) {
      return res.status(404).json({ message: "Note Not Found" });
    }
    res
      .status(200)
      .json({ message: "Note Deleted Successfully!", deletedNote: deletenote });
  } catch (error) {
    console.error("The error occure in the deleteNotes Controller");
    res.status(500).json({ message: "Internal server error" });
  }
};
