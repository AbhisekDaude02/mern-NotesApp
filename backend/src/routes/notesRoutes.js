import express from "express";
import {
  createNotes,
  deleteNotes,
  getAllNotes,
  getNoteById,
  updateNotes,
} from "../controllers/notesController.js";

const router = express.Router();

//! This route is for getting the notes
router.get("/", getAllNotes);

router.get("/:id", getNoteById)

//! This is used for posting notes
router.post("/", createNotes);

//! This Route is for updating a note
router.put("/:id", updateNotes);

//! This Route is for deleting a note
router.delete("/:id", deleteNotes);




export default router;
