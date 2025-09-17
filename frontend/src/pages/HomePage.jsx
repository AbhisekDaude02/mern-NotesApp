import { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import RateLimiting from "../components/RateLimiting";
import { NavLink } from "react-router-dom";

import axios from "axios";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import api from "../lib/axios";

const HomePage = () => {
  const [isRatelimiting, setIsRatelimiting] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loding, setLoding] = useState(true);
  //! Function to fetch the the notes from the database

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
      setIsRatelimiting(false);
      console.log(res.data);
    } catch (error) {
      console.log("Error in fetching the data", error);
      if (error.response.status === 429) {
        setIsRatelimiting(true);
      } else {
        toast.error("Failed to load notes");
      }
    } finally {
      setLoding(false);
    }
  };

  //! USeEffect to prevent rendering the fetch

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <>
      <div className="bg-[#222222] w-screen min-h-screen">
        {/* Header */}
        <header className="bg-black h-20 w-full shadow-amber-200 shadow-2xl flex justify-between p-5">
          <NavBar />
        </header>

        {/* Main Section */}
        <section className="p-6">
          <div>{isRatelimiting && <RateLimiting />}</div>

          <div className="max-w-7xl mx-auto p-4 mt-6">
            {loding && (<div className="text-center text-white py-10">Loding...</div>)}
            {notes.length>0 && !isRatelimiting && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                  notes.map((note)=>{
                 return <NoteCard key={note._id} note={note} setNotes={setNotes} />
                  })
                }

            </div>
          )}
          </div>

         
                    {!loding && notes.length === 0 && !isRatelimiting && (
              <div className="flex flex-col items-center justify-center py-20 text-center text-white">
                <h1 className="text-2xl font-bold mb-4">
                  You don’t have any notes yet ✨
                </h1>
                <p className="text-gray-400 mb-6">
                  Start by creating your first note and keep everything organized.
                </p>
                <NavLink
                  to="/create"
                  className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl text-lg font-semibold transition-all shadow-lg"
                >
                  ➕ Create Note
                </NavLink>
              </div>
            )}

        </section>
      </div>
    </>
  );
};

export default HomePage;
