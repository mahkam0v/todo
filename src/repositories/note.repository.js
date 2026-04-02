import Note from "../models/note.model.js"

export const findNotesByUserId = async (userId, query) => {
  const filter = { userId }
  if (query?.search) {
    filter.text = { $regex: query.search, $options: "i" }
  }
  return Note.find(filter)
}

export const findNotes = async (filters, page, limit) => {
  const skip = (page - 1) * limit
  return Note.find(filters).skip(skip).limit(limit)
}

export const findNoteById = async (id) => {
  return Note.findById(id)
}

export const create = async (userId, data) => {
  const newNote = new Note({
    userId: userId,
    ...data
  })
  return newNote.save()
}

export const updateNoteById = async (id, data) => {
  return Note.findByIdAndUpdate(id, data, { new: true })
}

export const deleteNoteById = async (id) => {
  return Note.findByIdAndDelete(id)
}