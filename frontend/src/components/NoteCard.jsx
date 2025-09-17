import axios from "axios";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";
import api from "../lib/axios";

const NoteCard = ({ note, key, setNotes }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to delete this notes?")) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev)=>prev.filter((note)=> note._id !== id))
      toast.success("Note is Deleted Successfully");
    } catch (error) {
      toast.error("Failed to delete the Notes");
    }
  };
  return (
    <>
      <li key={key} className="h-auto">
        <NavLink to={`/details/${note._id}`}>
          <div className="bg-[#2e2e2e] text-white rounded-2xl shadow-lg p-5 hover:shadow-amber-400 hover:scale-[1.02] transition-all duration-300">
            <h2 className="text-xl font-semibold mb-2">{note.title}</h2>
            <p className="text-sm text-gray-300 mb-4">{note.content}</p>

            <div className="flex justify-end gap-3">
              <button className="px-4 py-2 text-sm rounded-lg bg-amber-500 text-black font-medium hover:bg-amber-400 transition">
                Edit
              </button>
              <button
                className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white font-medium hover:bg-red-400 transition"
                onClick={(e) => handleDelete(e, note._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </NavLink>
      </li>
    </>
  );
};

export default NoteCard;
