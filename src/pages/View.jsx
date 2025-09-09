import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/recipeSlices'
import { addRecipe } from '../redux/slices/addSlice'   // 👈 import addRecipe
import { Link, useParams, useNavigate } from 'react-router-dom'

const View = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { allRecipes, loading, errorMsg } = useSelector(
    (state) => state.recipeReducer
  )

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const recipe = allRecipes?.find((r) => String(r.id) === id)

  if (loading) return <p className="text-white">Loading...</p>
  if (errorMsg) return <p className="text-red-500">{errorMsg}</p>
  if (!recipe) return <p className="text-gray-400">Recipe not found</p>

  return (
    <div className="rounded border p-4 border-white bg-black">
      <div className="text-center">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-auto h-70 ms-150 rounded mb-3"
        />
        <h3 className="text-xl p-4 font-bold text-white">{recipe.name}</h3>

        <h2 className="text-white">Ingredients:</h2>
        <p className="text-gray-400 text-sm ps-40 pe-40">{recipe.ingredients}</p>

        <h2 className="text-white">Instructions:</h2>
        <p className="text-gray-500 text-xs mt-1 ps-50 pe-50">
          {recipe.instructions}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-4">
        {/* ✅ Add to Redux and navigate */}
        <button
          onClick={() => {
            dispatch(addRecipe(recipe))   // 👈 save to Redux
            navigate('/add')              // 👈 go to Add page
          }}
          className="px-4 py-2 w-20 ms-160  text-white rounded bg-green-700 hover:bg-green-800"
        >
          ADD
        </button>

        <Link to="/">
          <button className="px-4 py-2 text-white rounded bg-green-700 hover:bg-green-800">
            Back
          </button>
        </Link>
      </div>
    </div>
  )
}

export default View
