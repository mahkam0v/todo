import * as noteRepository from "../repositories/note.repository.js"

// Controllerda getUserNotes deb chaqirilgan, shunga moslaymiz
export const getNotesByUserId = async (userId) => {
  return noteRepository.findNotesByUserId(userId)
}

export const getNoteById = async (id) => {
  const note = await noteRepository.findNoteById(id)
  if (!note) {
    const error = new Error("Note not found")
    error.statusCode = 404
    throw error
  }
  return note
}

export const getAllNotes = async (query) => {
  const filters = {}
  
  // Modelda text bo'lgani uchun text bo'yicha qidiramiz
  if (query.text) {
    filters.text = { $regex: query.text, $options: "i" }
  }

  const page = parseInt(query.page, 10) || 1
  const limit = parseInt(query.limit, 10) || 10

  return noteRepository.findNotes(filters, page, limit)
}

export const createNote = async (data) => {
  const { text, userId } = data

  if (!text) {
    const error = new Error("Text is required")
    error.statusCode = 400
    throw error
  }

  // Repository dagi create funksiyasiga to'g'ri ma'lumot uzatamiz
  return noteRepository.create(userId, { text })
}

export const updateNote = async (id, data) => {
  const updatedNote = await noteRepository.updateNoteById(id, data)
  if (!updatedNote) {
    const error = new Error("Note not found")
    error.statusCode = 404
    throw error
  }
  return updatedNote
}

export const deleteNote = async (id) => {
  const deletedNote = await noteRepository.deleteNoteById(id)
  if (!deletedNote) {
    const error = new Error("Note not found")
    error.statusCode = 404
    throw error
  }
  return deletedNote
}