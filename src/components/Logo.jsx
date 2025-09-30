import React from 'react'

function Logo() {
  return (
    <div className='max-w-7xl mx-auto ml-2 flex justify-start items-center'>
        <img className='logo' src="../logo.png" alt="FilmFindr" about='FilmFindr'/>
        <span className='text-3xl font-bold text-white tracking-wider'>FilmFindr</span>
    </div>
  )
}

export default Logo