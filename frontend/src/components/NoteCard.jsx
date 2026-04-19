import { PenSquareIcon, Trash2Icon } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router';
import { formatDate } from '../utils/date.js';
import api from '../utils/axios.js';
import toast from 'react-hot-toast';
const NoteCard = ({ note,setNotes }) => {
  const handleDelete = async (e,id) => {
    e.preventDefault();
    // Implement delete functionality here, e.g., call an API to delete the note
    if(!window.confirm("Are you sure you want to delete this note?")) return;
    try{
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully");
      // Optionally, you can also remove the note from the UI after deletion
      setNotes(prevNotes => prevNotes.filter(n => n._id !== id));
    }catch(error) {
      console.error("Error deleting note:", error);
      alert("Failed to delete note. Please try again later.");
    }
    console.log("Delete note with id:", id);
  };
  return (
    <Link to={`/notes/${note._id}`}
    className='card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-primary cursor-pointer'>
      <div className='card-body'>
        <h3 className='card-title text-base-content'>{note.title}</h3>
        <p className='text-base-content/70 line-clamp-3'>{note.content}</p>
        <div className='card-actions justify-between items-center mt-4'>
            <span className='text-sm text-base-content/60'>{formatDate(note.createdAt)}</span>
            <div className='flex items-center gap-1'>
                <PenSquareIcon className='size-4'/>
                <button className='btn btn-ghost btn-xs text-error' onClick={(e) =>handleDelete(e,note._id)} >
                    <Trash2Icon className='size-4' />
                </button>
            </div>
        </div>
      </div>
    </Link>
  )
}

export default NoteCard
