// models/Note.js
import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    starred: { type: Boolean, default: false } // ⭐ optional field if you want "starred notes"
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

const Note = mongoose.model("Note", noteSchema);
export default Note;
