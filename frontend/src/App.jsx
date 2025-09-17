import toast from "react-hot-toast"
import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import CreatePage from "./pages/CreatePage"
import NoteDetailsPage from "./pages/NoteDetailsPage"

export const App =()=>{
  return(<>
 <Routes>
  <Route path="/" element={<HomePage/>}/>
  <Route path="/create" element={<CreatePage/>} />
  <Route path="/details/:id" element={<NoteDetailsPage/>} />
 </Routes>
 
  </>)
}