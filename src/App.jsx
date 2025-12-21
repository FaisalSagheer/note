
import { Route, Routes } from 'react-router-dom'
import Home from './pages/HomePage'
import Create from './pages/CreatePage'
import NoteDetails from './pages/NoteDetailsPage'

function App() {
  return (
    <div className='relative h-full w-full'>
    <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#1c4e80_100%)]" />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/CreatePage' element={<Create />} />
        <Route path='/note/:id' element={<NoteDetails />} />
      </Routes>
    </div>
  )
}

export default App