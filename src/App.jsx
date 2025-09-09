import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import View from './pages/View'
import Add from './pages/Add'

function App(){

  return (
    <>
      <div>

        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/view/:id' element={<View/>}></Route>
           <Route path="/add" element={<Add />} />
        </Routes>
        <Footer/>
      </div>
    </>
  )
}

export default App
