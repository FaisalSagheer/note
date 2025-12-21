import React, { useState } from 'react'
import { Link } from 'react-router'
import { PlusIcon } from 'lucide-react'
function Nav() {
  return (
    <>
      <header className='bg-base-300 border-b border-base-content/10'>
        <div className='mx-auto max-w-6xl p-4'>
          <div className='flex justify-between'>
            <h1 className='font-mono tracking-tight text-primary text-3xl'>Note</h1>
            <div className='flex items-center gap-4'>
              <Link to={'/CreatePage'} className='btn btn-primary'>
                <PlusIcon className='size-6' />
                <span>Create Note</span>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Nav