import { NotebookIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router';

const NotesNotFound = () => {
  return (
    <div className='flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center'>
      <div className='bg-primary/10 rounded-full p-8'>
      <NotebookIcon className='size-10 text-primary' />
      </div>
        <h2 className='text-2xl font-semibold text-base-content'>No Notes Found</h2>
        <p className='text-base-content/70'>It seems you haven't created any notes yet. Start by creating a new note to see it here.</p>
        <Link to="/create" className='btn btn-primary'>Create Your First Note</Link>
    </div>
  )
}

export default NotesNotFound
