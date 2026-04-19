import Note from '../models/notesModel.js';
export async function getNotes(req, res) {
    try {
        const notes = await Note.find();
        res.status(200).json(notes);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}
export async function getNoteById(req, res) {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        res.status(200).json(note);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}
export async function createNote(req, res) {

    try {
        const { title, content } = req.body;
        const note = await Note.create({ title, content });
        res.status(201).json(note);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}
export async function updateNote(req, res) {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const note = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { returnDocument: "after" }
    );

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    return res.status(200).json(note); // ✅ THIS IS MISSING
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
}
export async function deleteNote(req, res) {
    try {
        const { id } = req.params;
        const note = await Note.findByIdAndDelete(id);
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        res.status(200).json({ message: 'Note deleted successfully!' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}