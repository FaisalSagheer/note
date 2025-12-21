
import express from 'express';
import { getAllNotes, createNote, Update, Delete, getNoteId } from '../controllers/notesController.js'
const router = express.Router()
router.get('/', getAllNotes)
router.post('/', createNote)
router.get('/:id',getNoteId)
router.put('/:id', Update)
router.delete('/:id', Delete)

export default router;