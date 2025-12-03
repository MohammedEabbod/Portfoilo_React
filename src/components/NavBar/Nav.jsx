import React from 'react'

function Nav() {
  return (
    <nav className='fixed top-4 left-1/2 -translate-x-1/2 
      w-[90%] rounded-lg z-50
       bg-white/10 backdrop-blur-md border
        border-white/10 
        flex justify-between items-center px-8 py-4'>
        <div className='text-white font-bold text-2xl'>Mohammed Emad</div>
        <div>
            <ul className='flex gap-8 text-white'>
                <li className='hover:text-cyan-400 text-md font-medium cursor-pointer transition-colors duration-300'>Home</li>
                <li className='hover:text-cyan-400 text-md font-medium cursor-pointer transition-colors duration-300'>About</li>
                <li className='hover:text-cyan-400 text-md font-medium cursor-pointer transition-colors duration-300'>Projects</li>
                <li className='hover:text-cyan-400 text-md font-medium cursor-pointer transition-colors duration-300'>Contact</li>
            </ul>
        </div>
    </nav>
  )
}

export default Nav