import * as noteService from "../services/note.service.js"

export const getUserNotes = async (req, res, next) => {
  try {
    const notes = await noteService.getNotesByUserId(
      req.params.userId,
      req.query
    )
    res.json(notes)
  } catch (error) {
    next(error)
  }
}

export const getNoteById = async (req, res, next) => {
  try {
    const note = await noteService.getNoteById(req.params.id)
    res.json(note)
  } catch (error) {
    next(error)
  }
}

export const getAllNotes = async (req, res, next) => {
  try {
    const notes = await noteService.getAllNotes(req.query)
    res.json(notes)
  } catch (error) {
    next(error)
  }
}

export const createNote = async (req, res, next) => {
  try {
    const note = await noteService.createNote({
      ...req.body,
      userId: req.params.userId
    });
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
};

export const updateNote = async (req, res, next) => {
  try {
    const updatedNote = await noteService.updateNote(
      req.params.id,
      req.body
    )

    res.json(updatedNote)
  } catch (error) {
    next(error)
  }
}

export const deleteNote = async (req, res, next) => {
  try {
    console.log("1. Controllerga so'rov keldi!");
    console.log("2. Kelgan ID:", req.params.id);

    const deletedNote = await noteService.deleteNote(req.params.id);
    
    console.log("3. Service'dan qaytgan natija:", deletedNote);

    res.json({
      message: "Note deleted",
      note: deletedNote
    });
  } catch (error) {
    console.log("XATO SODIR BO'LDI:", error.message);
    next(error);
  }
}