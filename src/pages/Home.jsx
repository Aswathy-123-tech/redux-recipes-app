import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/recipeSlices'
import { Link } from 'react-router-dom'

const Home = () => {
  const dispatch = useDispatch()
  const { allRecipes, loading, errorMsg } = useSelector(
    (state) => state.recipeReducer
  )

  const [currentPage, setCurentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')   // 👈 search state
  const productPerPage = 8

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  // ✅ Filter recipes based on search
  const filteredRecipes = allRecipes?.filter(
    (recipe) =>
      recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.ingredients?.join(' ').toLowerCase().includes(searchQuery.toLowerCase())
  )

  // ✅ Pagination calculations after filtering
  const totalPage = Math.ceil((filteredRecipes?.length || 0) / productPerPage) || 1
  const currentPageProductLastIndex = currentPage * productPerPage
  const currentPageProductFirstIndex = currentPageProductLastIndex - productPerPage
  const visibleAllRecipe = filteredRecipes?.slice(
    currentPageProductFirstIndex,
    currentPageProductLastIndex
  )

  const navigatToNext = () => {
    if (currentPage < totalPage) {
      setCurentPage(currentPage + 1)
    }
  }

  const navigatToBack = () => {
    if (currentPage > 1) {
      setCurentPage(currentPage - 1)
    }
  }

  return (
    <div>
      {/* ✅ Hero Section */}
      <div>
        <img
          src="https://i.pinimg.com/1200x/0c/ed/38/0ced38bcbd4b70db144a58959abf4e73.jpg"
          alt="Background"
          className="relative w-full h-160 opacity-90"
        />
        <img
          src="https://i.pinimg.com/1200x/0c/ed/38/0ced38bcbd4b70db144a58959abf4e73.jpg"
          alt=""
          className="absolute top-40 right-30 w-7xl px-2 py-1"
        />
        <h1 className="absolute top-70 right-150 text-white text-3xl">
          Cook Smarter, Eat Better
        </h1>
        <h2 className="absolute top-90 right-175 bg-white text-black opacity-50 rounded px-4 py-3 text-2xl shadow-white">
          Recipes
        </h2>
      </div>

      {/* ✅ Search Box */}
      <div className="bg-black text-center ">
              <h1 className='text-white pt-10'>Search your favorate recipes</h1>

        <input
          type="text"
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={(e) => {
            setCurentPage(1) // reset to first page when searching
            setSearchQuery(e.target.value)
          }}
          className="w-70 bg-white rounded p-2 mt-10"
        />
      </div>

      {/* ✅ Recipes Section */}
      <div className="bg-black py-10 px-6">
        {loading ? (
          <div className="flex justify-center items-center text-lg text-white">
            <img
              width={'80px'}
              height={'80px'}
              src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif"
              alt="Loading..."
            />
            <span className="ml-4">Loading...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {visibleAllRecipe?.length > 0 ? (
              visibleAllRecipe.map((recipe) => (
                <div
                  key={recipe?.id}
                  className="rounded border p-4 shadow-amber-50 border-green-900 bg-black"
                >
                  <div className="text-center">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-40 object-cover rounded mb-3"
                    />
                    <h3 className="text-xl text-white font-bold">{recipe.name}</h3>
                    <p className="text-gray-600 text-sm">
                      {recipe.ingredients?.slice(0, 3).join(', ')}...
                    </p>
                    <Link
                      to={`/view/${recipe.id}`}
                      className="bg-green-600 hover:bg-green-700 rounded p-2 mt-3 inline-block"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex justify-center items-center font-bold bg-black text-red-600 my-5 text-lg">
                Recipes not found
              </div>
            )}
          </div>
        )}
      </div>

      {/* ✅ Pagination */}
      <div className="text-2xl text-center font-bold pt-10 text-white bg-black">
        <span onClick={navigatToBack} className="cursor-pointer mr-5">
          ◀
        </span>
        <span className="text-white">
          {currentPage} of {totalPage}
        </span>
        <span onClick={navigatToNext} className="cursor-pointer ml-5">
          ▶
        </span>
      </div>
    </div>
  )
}

export default Home
