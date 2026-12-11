import React from 'react'

const Navbar = ({ showPage, page }) => {
  return (
    <nav className='border-b bg-white'>
        <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4" >
            <span className='text-3xl font-bold text-rose-800'>
                Profile Builder
            </span>
            <div className='flex gap-8'>
                <button onClick={() => showPage('create')}  className={`pb-2 font-medium ${
          page === "create"
            ?  ' text-gray-900' : 'text-gray-500 '
        }`}>
                    Create profile
                </button>

                <button onClick={() => showPage('profiles')}  className={`pb-2 font-medium ${
          page === "profiles"
            ?  ' text-gray-900' : 'text-gray-500 '
        }`}>
                    Saved Profiles 
                </button>
            </div>
        </div>
    </nav>
  )
}

export default Navbar