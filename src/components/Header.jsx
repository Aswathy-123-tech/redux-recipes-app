import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className="flex justify-between  bg-black text-white px-11 py-4 shadow-md">
      {/* Logo or Brand */}
      <h1 className="text-xl font-bold">RecipeFinder</h1>

      {/* Navigation Menu */}
      <ul className="flex space-x-8">
<Link to={'/'}>
          <li className="cursor-pointer hover:text-gray-400">Home</li>
  
</Link>        <Link to={'/add'}>
        <li className="cursor-pointer hover:text-gray-400">Added Recipes</li>
        </Link>
      </ul>
    </div>
  )
}

export default Header
