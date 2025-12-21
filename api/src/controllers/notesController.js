import Note from "../model/Note.js";

export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({createdAt:-1})
        res.status(200).json(notes)
    } catch (error) {
        console.log("Error Fetching Data", error)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export async function getNoteId(req, res) {
    try {
        const note = await Note.findById(req.params.id)
        res.status(200).json(note)
        if(!note){
            res.status(404).json({message:"Id Does Not Exist!"})
        }
    } catch (error) {
        console.log("Error Fetching Data", error)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export async function createNote(req, res) {
    try {
        const { title, desc } = await req.body;
        const newNote = new Note({ title, desc });

        await newNote.save();
        res.status(201).json(newNote)
    } catch (error) {
        console.log("Error in Creation", error)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export async function Update(req, res) {
    try {
        const { title, desc } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            {
                title, desc
            },
            { new: true })
        if (!updatedNote) {
            res.status(404).json({ message: "Id Does Not Exist!" })
        }
        res.status(200).json(updatedNote)
    } catch (error) {
        console.log("Error in Creation", error)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export async function Delete(req, res) {
    try {
        const deleteNote = await Note.findByIdAndDelete(req.params.id)
        if (!deleteNote) {
            res.status(404).json({ message: "Id Does Not Exist!" })
        }
        res.status(200).json({ message: 'Note Deleted!' })
    } catch (error) {
        console.log("Error in Creation", error)
        res.status(500).json({ message: "Internal Server Error" })

    }
}
