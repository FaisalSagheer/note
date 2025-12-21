
import { useEffect, useState } from "react"
import Nav from "../components/Nav"
import RateLimitedUI from "../components/RateLimitedUI"
import toast from 'react-hot-toast';
import Note from "../components/NoteCard"
import axiosInstance from "../lib/axios";
import NotFound from "../components/NoteNotFound";


const HomePage = () => {
  const [IsRateLimit, setIsRateLimit] = useState(false)
  const [notes, setnotes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axiosInstance.get("/notes")
        setnotes(res.data)
        setIsRateLimit(false)
        // console.log(res.data)
      } catch (error) {
        if (error.response?.status == 429) {
          setIsRateLimit(true)
        }
        else {
          toast('Failed to Fetch Notes')
        }
      }
      finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [])
  return (
    <div className="min-h-screen">
      <Nav />
      {IsRateLimit && <RateLimitedUI />}
      <div className="max-w-6xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading...</div>}
        {notes.length === 0 && !IsRateLimit && <NotFound />}
        {notes.length > 0 && !IsRateLimit && (
          <div className="items-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-8 lg:px-0">
            {notes.map((note) =>
              <Note note={note} setnotes={setnotes} key={note._id} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage
