import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true, maxlength: 5000 }, // limit size
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // ⭐ Mark note as important/favorite
  starred: { type: Boolean, default: false },

  // 📂 Add categories for filtering (flexible: can have multiple tags)
  categories: [{ type: String }]
}, { timestamps: true });

const Note = mongoose.model("Note", noteSchema);
export default Note;
