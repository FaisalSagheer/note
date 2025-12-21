import { PenSquare, TrashIcon } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router';
import { formateDate } from '../lib/utils';
import axiosInstance from '../lib/axios';
import toast from 'react-hot-toast';
function Note({ note, setnotes }) {
    const handleDelete = async (e, id) => {
        e.preventDefault() //To Prevent for navigating to noteDetails page
        if (!window.confirm('Are you sure for deletion?')) return;
        try {
            await axiosInstance.delete(`/notes/${id}`)
            setnotes(prev =>  prev.filter(note => note._id !== id) ) //Get rid of the deleted one!  
            toast.success("Note Deleted!")
        } catch (_) {
            toast.error('Deletion Error')
        }
    }
    return (
        <Link to={`/note/${note._id}`} className='card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-primary'>
            <div className='card-body'>
                <h3 className='card-title text-base-content'>
                    {note.title}
                </h3>
                <p className='text-base-content/70 line-clamp-3'>{note.desc}</p>
                <div className='card-actions justify-between items-center mt-4'>
                    <span className='text-sm text-base-content/60'>{formateDate(new Date(note.createdAt))}</span>
                    <div className='flex items-center gap-1'>
                        <PenSquare className='size-4' />
                        <button className='btn btn-ghost btn-xs text-error' onClick={(e) => handleDelete(e, note._id)}>
                            <TrashIcon className='size-4' />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default Note;