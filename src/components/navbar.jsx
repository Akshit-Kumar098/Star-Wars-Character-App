import React from 'react'
import img1 from '../assets/logo.png'

const Navbar = () => {

  const handleLogout = () => {
    sessionStorage.removeItem("demo_token");
    window.location.reload();
  };

  return (
    <div>
      <ul className='flex items-center justify-around p-4'>
        <li>
          <img src={img1} alt='logo' className='w-[150px]' />
        </li>
        <li>
          <button
            onClick={handleLogout}
            className='shadow-md rounded-xl bg-purple-200 py-2 px-4 border-gray-500 hover:bg-purple-300 transition'
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  )
}

export default Navbar
