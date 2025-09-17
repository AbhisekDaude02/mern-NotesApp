import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast, { LoaderIcon } from "react-hot-toast";

const NoteDetailsPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const{id}= useParams(); //! this is used to get the id when we clicked someone

  useEffect(()=>{
    const fetchNotes = async()=>{
      try {
        const res = await axios.get(`http://localhost:5001/api/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error in fetching the data");
        toast.error("Failed to fetch the note")
      }finally{
        setLoading(false)
      }
    };

    fetchNotes();
  },[id]);

  //! Delete functionatiy

  const handleDelete = async ()=>{
    if(!window.confirm("Are you sure want to delete the Note")) return;

    try {
      await axios.delete(`http://localhost:5001/api/notes/${id}`)
      toast.success("Note Deleted successfully");
      navigate("/");
    } catch (error) {

      toast.error("Failed the delete the Notes");
      
    }
  }

  const handleSaving = async ()=>{
    if(!note.title.trim() || !note.content.trim()){
      toast.error("Please add a title or content");
      return;
    }
      setSaving(true);

      try {
        await axios.put(`http://localhost:5001/api/notes/${id}`,note)
        toast.success("Note Updated Sucessfully");
        navigate("/")
      } catch (error) {
        toast.error("Failed to Update the Notes try again");
      } finally{
        setSaving(false)
      }


    
  }


  if(loading){
    return(
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='size-10'/>
      </div>
    )
  }
  return (
    <div className="p-6">
      {/* Back Button */}
      <Link

        to="/"
        className="flex items-center text-green-400 hover:text-green-200"
      >
        ← Back To Notes
      </Link>

      {/* Note Details Section */}
      <div className="mt-6 bg-[#1a1a1a] p-6 rounded-xl shadow-lg text-white">
        <div className="mb-4">
          <label className="block mb-2">Title</label>
          <input
            type="text"
            value={note.title}
            placeholder='Note Title'
            onChange={(e)=>setNote({...note,title:e.target.value})}
            className="w-full p-2 rounded-lg bg-[#2e2e2e] outline-none"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Content</label>
          <textarea
            value={note.content}
            placeholder='Note Content'
            onChange={(e)=>setNote({...note, content: e.target.value})}
            className="w-full p-2 rounded-lg bg-[#2e2e2e] outline-none"
          ></textarea>
        </div>
        <div className="flex justify-between">
          <button 
          onClick={handleDelete}
          className="bg-red-500 px-4 py-2 rounded-lg">Delete Note</button>
          <button
          onClick={handleSaving}
          disabled={saving}
           className="bg-green-500 px-4 py-2 rounded-lg">
            {saving? "Saving...":"Save Change"}
           </button>
        </div>
      </div>
    </div>
  )
}

export default NoteDetailsPage