import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router';
import axiosInstance from '../lib/axios';
import { ArrowLeftIcon, Loader, LoaderIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const NoteDetails = () => {

  const [note, setNote] = useState(null)
  const [save, setSave] = useState(false)
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axiosInstance.get(`/notes/${id}`)
        setNote(res.data)
        setLoading(false)
        // console.log(res)
      } catch (error) {
        toast('Error Fetching Data', error)
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id])
  const handleDelete = async () => {
    if (!window.confirm('Are You Sure?')) return;
    try {
      navigate('/')
      await axiosInstance.delete(`/notes/${id}`)
      toast.success('Note Deleted!')
      // console.log(id)
    } catch (_) {
      toast.error('Error In Deletion')
    }
  }
  const handleSave = async () => {
    setSave(true)
    if (!note.title.trim() || !note.desc.trim()) {
      toast.error("All Fields Are Required!")
    }
    try {
      await axiosInstance.put(`/notes/${id}`, note)
      toast.success('Update Successfull!')
      navigate('/')
    } catch (_) {
      toast.error('Error Updating Note')
    }
  }
  if (loading) {
    return (<>
      <div className='min-h-screen bg-base-200 flex justify-center items-center'>
        <LoaderIcon className='animate-spin size-10' />
      </div>
    </>)
  }
  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex items-center justify-between'>
            <Link to='/' className='btn btn-ghost'>
              <ArrowLeftIcon className='size-5' />
              Back To Notes
            </Link>
            <button className='btn btn-error btn-outline' onClick={handleDelete}>Delete Note</button>
          </div>
          <div className='flex justify-center items-center h-[70vh]'>
            <div className=''>
              <h2 className='card-title text-2xl mb-4'>Update Note</h2>

              <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-xs border p-4">
                <label className="fieldset-legend text-lg">Title</label>
                <input type="text" className="input" placeholder="Title" value={note.title} onChange={e => setNote({ ...note, title: e.target.value })} />
                <label className="fieldset-legend text-lg">Description</label>
                <textarea type="text" className="textarea h-24" placeholder="Description" value={note.desc} onChange={e => setNote({ ...note, desc: e.target.value })} />
                <button className='btn btn-secondary mt-3' type='submit' onClick={handleSave} disabled={save}>{save ? 'Updating' : 'Update'}</button>
              </fieldset>

            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default NoteDetails;
