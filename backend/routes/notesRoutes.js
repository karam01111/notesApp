import { Router } from "express";
import { createNote, getNotes, updateNote,deleteNote,getNoteById } from "../controllers/notesControllers.js";
const router = Router();

router.get("/api/notes", getNotes);
router.get("/api/notes/:id", getNoteById);

router.post("/api/notes", createNote );

router.put("/api/notes/:id", updateNote);

router.delete("/api/notes/:id", deleteNote);

export default router;