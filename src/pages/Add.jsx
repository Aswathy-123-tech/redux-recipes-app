import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeRecipe, clearRecipes } from '../redux/slices/addSlice'
import { Link } from 'react-router-dom'

const Add = () => {
  const dispatch = useDispatch()
  const addedRecipes = useSelector((state) => state.addedRecipes)

  if (addedRecipes.length === 0) {
    return <p className="text-center text-gray-400 mt-10">No recipes added yet!</p>
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Added Recipes</h2>

      <button
        onClick={() => dispatch(clearRecipes())}
        className="mb-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Clear All
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {addedRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className="border p-4 rounded bg-gray-900 text-white"
          >
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-32 object-cover rounded mb-3"
            />
            <h3 className="text-lg font-bold">{recipe.name}</h3>

            <button
              onClick={() => dispatch(removeRecipe(recipe.id))}
              className="mt-3 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Remove
            </button>
                                <Link 
                      to={`/view/${recipe.id}`} 
                      className="bg-green-600 hover:bg-green-700 rounded m-5 p-1 mt-3 text-black "
                    >
                    View
                    </Link>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Add
