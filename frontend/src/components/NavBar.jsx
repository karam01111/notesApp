import React from 'react'
import { Link } from 'react-router';
import { PlusIcon } from 'lucide-react';

const NavBar = () => {
  return <header className='bg-base-300 border-b border-base-content/10'>
    <div className='mx-auto max-w-7xl p-2'>
        <div className='flex items-center justify-between'>
            <h1 className='text-2xl font-bold text-primary'>Notes App</h1>
            <div className='flex items-center gap-4'>
                <Link to={"/create"} className='btn btn-primary rounded-3xl'>
                <PlusIcon className='size-5' />
                <span>Create Note</span>
                </Link>
            </div>
        </div>
    </div>
  </header>
}

export default NavBar
