import { Router } from "express"
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
} from "../controllers/note.controller.js"
import { validate } from "../middlewares/validate.middleware.js"
import { createNoteSchema } from "../../uploads/validators/note.validation.js"


const router = Router()

router.get("/", getAllNotes)
router.get("/:id", getNoteById)
router.post("/user/:userId", validate(createNoteSchema), createNote)
router.patch("/update/:id", updateNote)
router.delete("/:id", deleteNote)


export default router 