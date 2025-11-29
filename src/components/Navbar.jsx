import React from 'react'

const Navbar = () => {
    return (
        <nav className="bg-blue-500 shadow-xl p-2 text-white justify-between flex items-center">
            <nav className='shadow-xl text-2xl md:mx-8 underline font-bold'>iTask</nav>
            <ul className='flex gap-6 md:mx-8'>
                <li className='shadow-xl cursor-pointer hover:font-bold transition-all duration-100'>Home</li>
                <li className='shadow-xl cursor-pointer hover:font-bold transition-all duration-100'>Your Task</li>
                
            </ul>
        </nav>

    )
}

export default Navbar
