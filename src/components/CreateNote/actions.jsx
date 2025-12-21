// import toast from 'react-hot-toast'
// import axiosInstance from '../../lib/axios'
// import { useState } from 'react'
// import { useNavigate } from 'react-router'


// const [formData, setformData] = useState({ title: "", desc: "" })
// const [loading, setLoading] = useState(false)
// const handleChange = (e) => {
//     const value = e.target.value
//     const name = e.target.name
//     setformData((pre => ({
//         ...pre,
//         [name]: value
//     })))
// }
// const navigate = useNavigate()
// const handleSubmit = async (e) => {
//     e.preventDefault()
//     if (!formData.title.trim() || !formData.desc.trim()) {
//         toast.error("All fields are required!")
//         return
//     }
//     setLoading(true)
//     try {
//         await axiosInstance.post("/notes", formData)
//         setLoading(false)
//         toast.success('Note Created')
//         navigate('/')
//     }
//     catch (error) {
//         if (error.response.status === 429) {
//             toast.error('Slow Down! Too Many Requests', {
//                 duration: 4000,
//                 icon: "💀"
//             })
//         }
//     }

// }
