import React, { useState } from 'react'
import { ArrowLeftIcon } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import axiosInstance from '../../lib/axios'
function CreateNote() {
    const [formData, setformData] = useState({ title: "", desc: "" })
    const [loading, setLoading] = useState(false)
    const handleChange = (e) => {
        const value = e.target.value
        const name = e.target.name
        setformData((pre => ({
            ...pre,
            [name]: value
        })))
    }
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.title.trim() || !formData.desc.trim()) {
            toast.error("All fields are required!")
            return
        }
        setLoading(true)
        try {
            await axiosInstance.post("/notes", formData)
            setLoading(false)
            toast.success('Note Created')
            navigate('/')
        }
        catch (error) {
            if (error.response.status === 429) {
                toast.error('Slow Down! Too Many Requests', {
                    duration: 4000,
                    icon: "💀"
                })
            }
        }

    }
    return (
        <div className='min-h-screen bg-base-200'>
            <div className='container mx-auto px-4 py-8'>
                <div className='max-w-6xl mx-auto'>
                    <Link to='/' className='btn btn-ghost mb-6'>
                        <ArrowLeftIcon className='size-5' />
                        Back To Notes
                    </Link>
                    <div className='flex justify-center items-center h-[70vh]'>
                        <div className=''>
                            <h2 className='card-title text-2xl mb-4'>Create Note</h2>
                            <form onSubmit={handleSubmit}>
                                <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-xs border p-4">
                                    <label className="fieldset-legend text-lg">Title</label>
                                    <input type="text" className="input" name='title' placeholder="Title" value={formData.title} onChange={handleChange} />
                                    <label className="fieldset-legend text-lg">Description</label>
                                    <textarea type="text" className="textarea h-24" placeholder="Description" name='desc' value={formData.desc} onChange={handleChange} />
                                    <button className='btn btn-secondary mt-3' type='submit' disabled={loading}>{loading ? 'Creating' : 'Create'}</button>
                                </fieldset>
                            </form>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateNote