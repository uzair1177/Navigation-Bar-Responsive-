import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='bg-gray-900 text-white  sticky top-0 z-50 '>
      
      <div className='max-w-7xl mx-auto px-4'>
        
        <div className='flex justify-between items-center h-16'>
          
          <h1 className='text-2xl font-bold'>MyLogo</h1>

          {/* Desktop Menu */}
          <div className='hidden md:flex space-x-6 '>
            <Link to='/' className='hover:text-gray-300'>Home</Link>
            <Link to='/contact' className='hover:text-gray-300'>Contact</Link>
            <Link to='/about' className='hover:text-gray-300'>About</Link>
            <Link to='/services' className='hover:text-gray-300'>Services</Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl focus:outline-none"
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col space-y-2 pb-4">
            <Link to="/" className="block py-2 hover:text-gray-300">Home</Link>
            <Link to="/about" className="block py-2 hover:text-gray-300">About</Link>
            <Link to="/services" className="block py-2 hover:text-gray-300">Services</Link>
            <Link to="/contact" className="block py-2 hover:text-gray-300">Contact</Link>
          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar;