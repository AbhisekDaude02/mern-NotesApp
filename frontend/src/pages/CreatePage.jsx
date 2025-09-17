import React from "react";
import { useState } from "react";
import { Link,  useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTitle("");
    setContent("");
if(!title.trim() || !content.trim()){
  toast.error("All the field are required");
  return;
}

  setLoading(true);
 try {
   await api.post("/notes",{
    title,
    content
   });
   toast.success("Notes Created Sucessfully");
   navigate("/")
 } catch (error) {
  toast.error("failed to create the notes please try again")
 }finally{
setLoading(false);
 }
    
    
  };
  return (
    <>
      <div className="min-h-screen bg-black flex flex-col items-center py-10 px-4 text-white">
        {/* Back Button */}
        <div className="w-full max-w-2xl flex items-center mb-6">
          <Link
            to="/"
            className="flex items-center text-gray-300 hover:text-white transition"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Notes
          </Link>
        </div>

        {/* Card */}
        <div className="w-full max-w-2xl bg-neutral-900 rounded-2xl shadow-lg p-6">
          <h1 className="text-xl font-semibold mb-6 text-center">
            Create New Note
          </h1>

          {/* Title Input */}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm mb-2">Title</label>
              <input
                type="text"
                placeholder="Note title"
                className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700 focus:border-green-500 focus:ring focus:ring-green-500/30 outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Content Input */}
            <div className="mb-6">
              <label className="block text-sm mb-2">Content</label>
              <textarea
                rows="5"
                placeholder="Write your note here..."
                className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700 focus:border-green-500 focus:ring focus:ring-green-500/30 outline-none resize-none"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              ></textarea>
            </div>

            {/* Button */}
            <button className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition">
              {loading? (<div className="text-center text-white ">Creating...</div>): "Create Note"}
            </button>
          </form>
           
        </div>
      </div>
    </>
  );
};

export default CreatePage;
